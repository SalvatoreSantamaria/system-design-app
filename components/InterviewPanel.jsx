'use client'

import { useState } from 'react'

export default function InterviewPanel({ questions = [], notes = '', onNotesChange }) {
  const [step, setStep] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  const currentQuestion = questions[step] || null
  const isLast = step >= questions.length - 1

  const panelContent = (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-4">
        <h2 className="font-semibold text-slate-900">Interview mode</h2>
        <p className="mt-1 text-xs text-slate-500">
          Question {questions.length ? step + 1 : 0} of {questions.length}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {currentQuestion ? (
          <p className="text-sm leading-relaxed text-slate-800">{currentQuestion}</p>
        ) : (
          <p className="text-sm text-slate-500">No follow-up questions for this prompt.</p>
        )}

        <div className="mt-6">
          <label htmlFor="session-notes" className="mb-1 block text-xs font-medium text-slate-600">
            Your notes
          </label>
          <textarea
            id="session-notes"
            value={notes}
            onChange={(e) => onNotesChange?.(e.target.value)}
            rows={5}
            placeholder="Capture your answers and tradeoffs…"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {questions.length > 0 && (
        <div className="flex gap-2 border-t border-slate-200 p-4">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() => setStep((s) => Math.min(questions.length - 1, s + 1))}
            className="flex-1 rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 border-l border-slate-200 bg-white md:flex md:flex-col">
        {panelContent}
      </aside>

      {/* Mobile bottom sheet toggle */}
      <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-slate-800"
        >
          <span>Interview questions</span>
          <span>{mobileOpen ? '▼' : '▲'}</span>
        </button>

        {mobileOpen && (
          <div className="max-h-[45vh] overflow-y-auto border-t border-slate-100">
            {panelContent}
          </div>
        )}
      </div>
    </>
  )
}
