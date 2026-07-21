'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function Header() {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-semibold text-slate-900 hover:text-sky-700">
          System Design App
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          <Link href="/prompts" className="text-slate-600 hover:text-sky-700">
            Prompts
          </Link>
          <Link href="/practice" className="text-slate-600 hover:text-sky-700">
            My Practice
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50"
          >
            Sign out
          </button>
        </nav>
      </div>
    </header>
  )
}
