import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { difficultyClass } from '@/lib/components'
import Header from '@/components/Header'

export default async function PromptsPage() {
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

  const { data: prompts, error } = await supabase
    .from('prompts')
    .select('id, title, description, category, difficulty, tags')
    .order('created_at', { ascending: true })

  return (
    <>
      <Header />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Prompt library</h1>
        <p className="text-slate-600 mb-6 text-sm">
          Pick a system design problem and practice on the whiteboard.
        </p>

        {error && (
          <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
            Failed to load prompts: {error.message}
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(prompts || []).map((prompt) => (
            <Link
              key={prompt.id}
              href={`/prompt/${prompt.id}`}
              className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="font-semibold text-slate-900">{prompt.title}</h2>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${difficultyClass(prompt.difficulty)}`}>
                  {prompt.difficulty}
                </span>
              </div>
              <p className="mb-3 line-clamp-2 text-sm text-slate-600">{prompt.description}</p>
              <div className="flex flex-wrap gap-1">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  {prompt.category}
                </span>
                {(prompt.tags || []).map((tag) => (
                  <span key={tag} className="rounded bg-sky-50 px-2 py-0.5 text-xs text-sky-700">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        {!error && prompts?.length === 0 && (
          <p className="text-sm text-slate-500">No prompts found. Run the seed SQL in Supabase.</p>
        )}
      </div>
    </>
  )
}
