import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ReadingResults from '@/components/palm/ReadingResults'

export default async function ReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: reading, error } = await supabase
    .from('readings')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !reading) notFound()

  return (
    <>
      <Navbar />
      <ReadingResults reading={reading} />
      <Footer />
    </>
  )
}
