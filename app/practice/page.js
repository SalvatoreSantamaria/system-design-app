import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { difficultyClass } from '@/lib/components'
import Header from '@/components/Header'

export default async function PracticePage() {
  const supabase = await createClient()

  if (!supabase) {
    return (
      <>
        <Header />
        <div className="container mx-auto p-6">
          <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
            Supabase is not configured. Add environment variables in Vercel and redeploy.
          </p>
        </div>
      </>
    )
  }

  const { data: sessions, error } = await supabase
    .from('sessions')
    .select('id, status, updated_at, notes, prompts ( id, title, difficulty, category )')
    .order('updated_at', { ascending: false })

  return (
    <>
      <Header />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">My practice</h1>
        <p className="text-slate-600 mb-6 text-sm">
          Resume in-progress sessions or review completed ones.
        </p>

        {error && (
          <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
            Failed to load sessions: {error.message}
          </p>
        )}

        <div className="space-y-3">
          {(sessions || []).map((session) => (
            <Link
              key={session.id}
              href={`/prompt/${session.prompts?.id}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-sky-300"
            >
              <div>
                <h2 className="font-medium text-slate-900">
                  {session.prompts?.title || 'Unknown prompt'}
                </h2>
                <p className="text-xs text-slate-500">
                  Updated {new Date(session.updated_at).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {session.prompts?.difficulty && (
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficultyClass(session.prompts.difficulty)}`}>
                    {session.prompts.difficulty}
                  </span>
                )}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    session.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {session.status === 'completed' ? 'Completed' : 'In progress'}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {!error && sessions?.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-sm text-slate-600 mb-4">No practice sessions yet.</p>
            <Link
              href="/prompts"
              className="inline-block rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
            >
              Browse prompts
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
