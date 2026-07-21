export const COMPONENT_TYPES = [
  { type: 'client', label: 'Client', color: 'bg-sky-100 border-sky-400 text-sky-900' },
  { type: 'api', label: 'API Server', color: 'bg-violet-100 border-violet-400 text-violet-900' },
  { type: 'loadbalancer', label: 'Load Balancer', color: 'bg-amber-100 border-amber-400 text-amber-900' },
  { type: 'db', label: 'Database', color: 'bg-emerald-100 border-emerald-400 text-emerald-900' },
  { type: 'cache', label: 'Cache', color: 'bg-rose-100 border-rose-400 text-rose-900' },
  { type: 'queue', label: 'Message Queue', color: 'bg-orange-100 border-orange-400 text-orange-900' },
  { type: 'cdn', label: 'CDN', color: 'bg-cyan-100 border-cyan-400 text-cyan-900' }
]

export function normalizeFollowUpQuestions(raw) {
  if (!raw) return []
  if (!Array.isArray(raw)) return []

  return raw.map((item) => {
    if (typeof item === 'string') return item
    if (Array.isArray(item)) return item[0] || ''
    return String(item)
  }).filter(Boolean)
}

export function difficultyClass(difficulty) {
  switch (difficulty) {
    case 'easy':
      return 'bg-green-100 text-green-800'
    case 'hard':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-yellow-100 text-yellow-800'
  }
}
