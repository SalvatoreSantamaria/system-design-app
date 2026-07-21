'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { normalizeFollowUpQuestions, difficultyClass } from '@/lib/components'
import { debounce } from '@/lib/debounce'
import Whiteboard from '@/components/Whiteboard/Whiteboard'
import InterviewPanel from '@/components/InterviewPanel'

export default function PracticeWorkspace({ prompt, existingSession }) {
  const supabase = createClient()
  const [sessionId, setSessionId] = useState(existingSession?.id || null)
  const [nodes, setNodes] = useState(existingSession?.nodes || [])
  const [edges, setEdges] = useState(existingSession?.edges || [])
  const [notes, setNotes] = useState(existingSession?.notes || '')
  const [status, setStatus] = useState(existingSession?.status || 'in_progress')
  const [saveState, setSaveState] = useState('saved')
  const nodesRef = useRef(nodes)
  const edgesRef = useRef(edges)
  const notesRef = useRef(notes)

  const questions = normalizeFollowUpQuestions(prompt.follow_up_questions)

  useEffect(() => {
    nodesRef.current = nodes
    edgesRef.current = edges
    notesRef.current = notes
  }, [nodes, edges, notes])

  const persistSession = useCallback(
    async (patch = {}) => {
      setSaveState('saving')

      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user) {
        setSaveState('error')
        return
      }

      const payload = {
        user_id: user.id,
        prompt_id: prompt.id,
        nodes: patch.nodes ?? nodesRef.current,
        edges: patch.edges ?? edgesRef.current,
        notes: patch.notes ?? notesRef.current,
        status: patch.status ?? status
      }

      if (sessionId) {
        const { error } = await supabase.from('sessions').update(payload).eq('id', sessionId)
        if (error) {
          setSaveState('error')
          return
        }
      } else {
        const { data, error } = await supabase
          .from('sessions')
          .insert(payload)
          .select('id')
          .single()

        if (error) {
          setSaveState('error')
          return
        }

        setSessionId(data.id)
      }

      setSaveState('saved')
    },
    [supabase, prompt.id, sessionId, status]
  )

  const debouncedSave = useRef(
    debounce((patch) => {
      persistSession(patch)
    }, 800)
  ).current

  const handleDiagramChange = useCallback(
    (nextNodes, nextEdges) => {
      setNodes(nextNodes)
      setEdges(nextEdges)
      nodesRef.current = nextNodes
      edgesRef.current = nextEdges
      setSaveState('unsaved')
      debouncedSave({ nodes: nextNodes, edges: nextEdges })
    },
    [debouncedSave]
  )

  const handleNotesChange = useCallback(
    (value) => {
      setNotes(value)
      notesRef.current = value
      setSaveState('unsaved')
      debouncedSave({ notes: value })
    },
    [debouncedSave]
  )

  async function handleMarkComplete() {
    setStatus('completed')
    await persistSession({ status: 'completed' })
  }

  const saveLabel =
    saveState === 'saving'
      ? 'Saving…'
      : saveState === 'error'
        ? 'Save failed'
        : saveState === 'unsaved'
          ? 'Unsaved changes'
          : 'Saved'

  return (
    <div className="flex h-[calc(100vh-57px)] flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div>
          <Link href="/prompts" className="text-xs text-sky-600 hover:underline">
            ← Back to prompts
          </Link>
          <h1 className="text-lg font-semibold text-slate-900">{prompt.title}</h1>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className={`rounded-full px-2 py-0.5 font-medium ${difficultyClass(prompt.difficulty)}`}>
              {prompt.difficulty}
            </span>
            <span>{prompt.category}</span>
            <span className="text-slate-400">·</span>
            <span>{saveLabel}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => persistSession()}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
          >
            Save now
          </button>
          {status !== 'completed' && (
            <button
              type="button"
              onClick={handleMarkComplete}
              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Mark complete
            </button>
          )}
        </div>
      </div>

      <p className="border-b border-slate-100 bg-white px-4 py-2 text-sm text-slate-600 md:px-6">
        {prompt.description}
      </p>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row pb-14 md:pb-0">
        <div className="min-h-0 flex-1">
          <Whiteboard
            initialNodes={nodes}
            initialEdges={edges}
            onChange={handleDiagramChange}
          />
        </div>
        <InterviewPanel
          questions={questions}
          notes={notes}
          onNotesChange={handleNotesChange}
        />
      </div>
    </div>
  )
}
