import { NextResponse } from 'next/server'

// DEVELOPMENT ONLY — remove before going to production
// Visit http://localhost:3000/api/debug-key to check your setup
export async function GET() {
  const apiKey = process.env.OPENROUTER_API_KEY
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  const checks: Record<string, string> = {
    openrouter_key_set: apiKey ? `YES (starts with: ${apiKey.slice(0, 8)}...)` : 'MISSING ❌',
    supabase_url_set: supabaseUrl ? `YES (${supabaseUrl})` : 'MISSING ❌',
    service_role_key_set: serviceKey ? `YES (starts with: ${serviceKey.slice(0, 8)}...)` : 'MISSING ❌',
  }

  // Test a minimal text-only call to OpenRouter to validate key + model access
  let modelTest = 'not tested'
  if (apiKey) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'AetherPalm Debug',
        },
        body: JSON.stringify({
          model: 'anthropic/claude-sonnet-4.6',
          max_tokens: 30,
          messages: [{ role: 'user', content: 'Reply with exactly: {"status":"ok"}' }],
        }),
      })
      const data = await res.json()
      const content = data.choices?.[0]?.message?.content
      modelTest = res.ok
        ? `✅ OK — model responded: ${content}`
        : `❌ HTTP ${res.status}: ${JSON.stringify(data)}`
    } catch (e: any) {
      modelTest = `❌ Exception: ${e.message}`
    }
  }

  return NextResponse.json({ checks, modelTest })
}
