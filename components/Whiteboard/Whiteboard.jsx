'use client'

import { useCallback, useEffect, useRef } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow
} from 'reactflow'
import 'reactflow/dist/style.css'

import ComponentPalette from './ComponentPalette'
import { nodeTypes } from './nodeTypes'

let nodeId = 0
function nextNodeId() {
  nodeId += 1
  return `node-${nodeId}`
}

function WhiteboardInner({ initialNodes = [], initialEdges = [], onChange }) {
  const reactFlowWrapper = useRef(null)
  const isFirstRender = useRef(true)
  const { screenToFlowPosition } = useReactFlow()
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    onChange?.(nodes, edges)
  }, [nodes, edges, onChange])

  const onConnect = useCallback(
    (connection) => {
      setEdges((eds) => addEdge(connection, eds))
    },
    [setEdges]
  )

  const addComponent = useCallback(
    (component, position) => {
      const id = nextNodeId()
      const newNode = {
        id,
        type: 'system',
        position: position || {
          x: 100 + Math.random() * 200,
          y: 80 + Math.random() * 160
        },
        data: { label: component.label, nodeType: component.type }
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [setNodes]
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/reactflow')
      if (!type || !reactFlowWrapper.current) return

      const labels = {
        client: 'Client',
        api: 'API Server',
        loadbalancer: 'Load Balancer',
        db: 'Database',
        cache: 'Cache',
        queue: 'Message Queue',
        cdn: 'CDN'
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY
      })

      addComponent({ type, label: labels[type] || type }, position)
    },
    [screenToFlowPosition, addComponent]
  )

  return (
    <div className="flex h-full min-h-[480px] flex-col md:flex-row">
      <aside className="hidden w-44 shrink-0 border-r border-slate-200 bg-white p-3 md:block">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Components
        </p>
        <ComponentPalette onAdd={addComponent} layout="sidebar" />
      </aside>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="border-b border-slate-200 bg-white p-3 md:hidden">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Tap to add
          </p>
          <ComponentPalette onAdd={addComponent} layout="bottom" />
        </div>

        <div className="flex-1" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            panOnScroll
            zoomOnPinch
            preventScrolling
            className="bg-slate-50"
          >
            <Background gap={16} size={1} />
            <Controls className="!shadow-sm" />
            <MiniMap className="!shadow-sm hidden sm:block" />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

export default function Whiteboard(props) {
  return (
    <ReactFlowProvider>
      <WhiteboardInner {...props} />
    </ReactFlowProvider>
  )
}
