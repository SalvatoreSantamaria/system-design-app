'use client'

import { COMPONENT_TYPES } from '@/lib/components'

export default function ComponentPalette({ onAdd, layout = 'sidebar' }) {
  const isMobile = layout === 'bottom'

  return (
    <div
      className={
        isMobile
          ? 'flex gap-2 overflow-x-auto pb-1'
          : 'flex flex-col gap-2'
      }
    >
      {COMPONENT_TYPES.map((component) => (
        <button
          key={component.type}
          type="button"
          draggable={!isMobile}
          onDragStart={(event) => {
            event.dataTransfer.setData('application/reactflow', component.type)
            event.dataTransfer.effectAllowed = 'move'
          }}
          onClick={() => onAdd(component)}
          className={`shrink-0 rounded-lg border-2 px-3 py-2 text-left text-sm font-medium transition hover:opacity-90 ${component.color} ${
            isMobile ? 'min-w-[120px]' : 'w-full'
          }`}
        >
          {component.label}
        </button>
      ))}
    </div>
  )
}
