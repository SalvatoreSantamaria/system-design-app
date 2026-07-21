'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

const isConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isConfigured) {
      setStatus('error')
      setMessage(
        'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and restart the dev server.'
      )
      return
    }

    setStatus('loading')
    setMessage('')

    const supabase = createClient()
    const next = new URLSearchParams(window.location.search).get('next') || '/prompts'

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`
      }
    })

    if (error) {
      setStatus('error')
      setMessage(error.message)
      return
    }

    setStatus('sent')
    setMessage('Check your email for a magic link to sign in.')
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold mb-2">Sign in</h1>
        <p className="text-slate-600 mb-6 text-sm">
          Enter your email and we&apos;ll send you a magic link. Works on phone and desktop.
        </p>

        {!isConfigured && (
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            <p className="font-medium">Missing Supabase config</p>
            <p className="mt-1">
              Create <code className="text-xs">.env.local</code> with{' '}
              <code className="text-xs">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code className="text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (the anon/public key
              from Supabase → Settings → API). Then restart <code className="text-xs">npm run dev</code>.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'loading' || status === 'sent'}
            className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending…' : 'Send magic link'}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm ${status === 'error' ? 'text-red-600' : 'text-emerald-600'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  )
}
