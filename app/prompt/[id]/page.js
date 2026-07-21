import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Header from '@/components/Header'
import PracticeWorkspace from '@/components/PracticeWorkspace'

export default async function PromptPracticePage({ params }) {
  const { id } = await params
  const supabase = await createClient()

  if (!supabase) {
    notFound()
  }

  const {
    data: { user }
  } = await supabase.auth.getUser()

  const { data: prompt, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !prompt) {
    notFound()
  }

  let existingSession = null

  if (user) {
    const { data: sessions } = await supabase
      .from('sessions')
      .select('*')
      .eq('prompt_id', id)
      .eq('user_id', user.id)
      .eq('status', 'in_progress')
      .order('updated_at', { ascending: false })
      .limit(1)

    existingSession = sessions?.[0] || null
  }

  return (
    <>
      <Header />
      <PracticeWorkspace prompt={prompt} existingSession={existingSession} />
    </>
  )
}
