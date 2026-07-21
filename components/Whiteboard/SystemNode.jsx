'use client'

import { Handle, Position } from 'reactflow'
import { COMPONENT_TYPES } from '@/lib/components'

const colorByType = Object.fromEntries(
  COMPONENT_TYPES.map((c) => [c.type, c.color])
)

export default function SystemNode({ data }) {
  const color = colorByType[data.nodeType] || 'bg-slate-100 border-slate-400 text-slate-900'

  return (
    <div className={`min-w-[120px] rounded-lg border-2 px-3 py-2 text-center text-sm font-medium shadow-sm ${color}`}>
      <Handle type="target" position={Position.Left} className="!w-3 !h-3 !bg-slate-500" />
      <div>{data.label}</div>
      <Handle type="source" position={Position.Right} className="!w-3 !h-3 !bg-slate-500" />
    </div>
  )
}
