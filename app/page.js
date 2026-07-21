import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  let user = null

  if (supabase) {
    const {
      data: { user: authUser }
    } = await supabase.auth.getUser()
    user = authUser
  }

  let completedCount = 0
  let inProgressCount = 0

  if (user && supabase) {
    const { data: sessions } = await supabase
      .from('sessions')
      .select('status')
      .eq('user_id', user.id)

    completedCount = sessions?.filter((s) => s.status === 'completed').length || 0
    inProgressCount = sessions?.filter((s) => s.status === 'in_progress').length || 0
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-3">System Design Learning App</h1>
      <p className="text-slate-600 mb-8 max-w-2xl">
        Practice system design with an interactive whiteboard and interviewer-style follow-up
        questions. Sketch architectures, connect components, and save your progress across devices.
      </p>

      {user ? (
        <div className="mb-8 grid gap-4 sm:grid-cols-3 max-w-2xl">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-2xl font-bold text-slate-900">{completedCount}</p>
            <p className="text-sm text-slate-600">Completed</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-2xl font-bold text-slate-900">{inProgressCount}</p>
            <p className="text-sm text-slate-600">In progress</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-2xl font-bold text-slate-900">{completedCount + inProgressCount}</p>
            <p className="text-sm text-slate-600">Total sessions</p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Link
          href={user ? '/prompts' : '/login'}
          className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-700"
        >
          {user ? 'Browse prompts' : 'Sign in to start'}
        </Link>
        {user && (
          <Link
            href="/practice"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            My practice
          </Link>
        )}
      </div>
    </div>
  )
}
