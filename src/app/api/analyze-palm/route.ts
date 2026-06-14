import { NextRequest, NextResponse } from 'next/server'
import { analyzePalmImage } from '@/lib/palm-ai'
import { createClient } from '@supabase/supabase-js'

// Always initialise admin client once at module level
const getAdmin = () =>
  createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, userId, isGuest } = await request.json()

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image data provided' }, { status: 400 })
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: 'Server misconfiguration: OPENROUTER_API_KEY missing from .env.local' },
        { status: 500 }
      )
    }

    // ── GUEST FLOW ────────────────────────────────────────────────
    // No auth, no DB write — just return the AI reading inline
    if (isGuest || !userId) {
      const reading = await analyzePalmImage(imageBase64)
      return NextResponse.json({ reading })
    }

    // ── LOGGED-IN FLOW ────────────────────────────────────────────
    const admin = getAdmin()

    // 1. Fetch current credits — single source of truth
    const { data: profile, error: profileErr } = await admin
      .from('profiles')
      .select('credits')
      .eq('id', userId)
      .single()

    if (profileErr || !profile) {
      return NextResponse.json(
        { error: 'Could not load your profile. Please try again.' },
        { status: 404 }
      )
    }

    // 2. Gate: no credits → reject before calling AI
    if (profile.credits <= 0) {
      return NextResponse.json(
        { error: 'INSUFFICIENT_CREDITS', creditsRemaining: 0 },
        { status: 402 }  // Payment Required
      )
    }

    // 3. Deduct 1 credit atomically (only if still > 0)
    const { data: updated, error: deductErr } = await admin
      .from('profiles')
      .update({ credits: profile.credits - 1 })
      .eq('id', userId)
      .eq('credits', profile.credits)   // optimistic lock — prevents double-spend
      .select('credits')
      .single()

    if (deductErr || !updated) {
      return NextResponse.json(
        { error: 'Credit deduction failed. Please try again.' },
        { status: 409 }
      )
    }

    // 4. Now call AI — credits already deducted
    const reading = await analyzePalmImage(imageBase64)

    // 5. Save reading to DB
    const { data: savedReading, error: insertErr } = await admin
      .from('readings')
      .insert({
        user_id: userId,
        image_url: null,
        life_line: reading.life_line,
        heart_line: reading.heart_line,
        head_line: reading.head_line,
        career_insight: reading.career_insight,
        overall_summary: reading.overall_summary,
        vitality_score: reading.vitality_score,
        dominant_theme: reading.dominant_theme,
      })
      .select('id')
      .single()

    if (insertErr) {
      // AI ran + credit deducted — still return reading so user isn't stranded
      console.error('[analyze-palm] DB insert failed after credit deduction:', insertErr)
      return NextResponse.json({
        reading,
        creditsRemaining: updated.credits,
        warning: 'Reading not saved to history.',
      })
    }

    return NextResponse.json({
      readingId: savedReading.id,
      creditsRemaining: updated.credits,
    })

  } catch (err: any) {
    console.error('[analyze-palm] Uncaught:', err.message)
    return NextResponse.json(
      { error: err.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
