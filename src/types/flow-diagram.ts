export type FlowTone = 'primary' | 'secondary' | 'info' | 'warning' | 'danger' | 'success'

export interface FlowGroup {
  id: string
  label: string
  x: number
  y: number
  width: number
  height: number
  tone?: 'default' | 'accent' | 'warning' | 'danger'
}

export interface FlowNodeItem {
  id: string
  label: string
  subtitle?: string
  badge?: string
  group?: string
  x: number
  y: number
  width?: number
  height?: number
  tone?: FlowTone
  scope?: string
  role: string
  riskMitigation?: string
  props?: Record<string, string | number | boolean>
  snippet?: string
  snippetLang?: string
  link?: string
  /** Optional fields compatible with yak-map ProjectNode schema */
  from?: Array<string | { name: string, label?: string }>
  deps?: string[]
  dashed?: boolean
  faded?: boolean
}

export interface FlowEdgeItem {
  id: string
  source: string
  target: string
  label?: string
  dashed?: boolean
  animated?: boolean
  tone?: 'default' | 'primary' | 'warning' | 'danger'
  sourceHandle?: 't' | 'r' | 'b' | 'l' | 't-src' | 'l-src'
  targetHandle?: 't' | 'r' | 'b' | 'l' | 'b-tgt' | 'r-tgt'
}

export interface FlowStep {
  id: string
  label: string
  badge: string
  cost: string
  title: string
  desc: string
  output: string
  activeNodes: string[]
  activeEdges: string[]
  latencyNote?: string
}

export interface FlowDiagramSpec {
  id: string
  title: string
  subtitle?: string
  groups?: FlowGroup[]
  nodes: FlowNodeItem[]
  edges: FlowEdgeItem[]
  steps?: FlowStep[]
  initialStepIndex?: number
}
