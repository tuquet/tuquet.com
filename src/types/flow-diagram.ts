export type FlowTone = 'primary' | 'secondary' | 'info' | 'warning' | 'danger' | 'success'

export type FlowIconKey
  = | 'chat'
    | 'gateway'
    | 'search'
    | 'graph'
    | 'shield'
    | 'llm'
    | 'db'
    | 'queue'
    | 'sync'
    | 'cron'
    | 'gate'
    | 'ops'
    | 'user'
    | 'order'
    | 'item'
    | 'sku'
    | 'issue'
    | 'supplier'
    | 'batch'
    | 'symptom'
    | 'policy'
    | 'case'
    | 'block'

export type FlowHandleId
  = | 't'
    | 't-left'
    | 't-right'
    | 'r'
    | 'r-top'
    | 'r-bottom'
    | 'b'
    | 'b-left'
    | 'b-right'
    | 'l'
    | 'l-top'
    | 'l-bottom'
    | 't-src'
    | 'b-tgt'
    | 'r-tgt'
    | 'r-top-tgt'
    | 'r-bottom-tgt'
    | 'l-src'
    | 't-left-tgt'
    | 't-right-tgt'
    | 'b-left-src'
    | 'b-right-src'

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
  meta?: string
  icon?: FlowIconKey
  locked?: boolean
  tags?: string[]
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
  pulse?: boolean
  laneY?: number
  tags?: string[]
  tone?: 'default' | 'primary' | 'warning' | 'danger'
  sourceHandle?: FlowHandleId
  targetHandle?: FlowHandleId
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

export interface FlowLens {
  id: string
  label: string
}

export interface FlowLegendItem {
  label: string
  style: 'solid' | 'dashed-warning' | 'dashed-danger' | 'pulse'
}

export interface FlowDiagramSpec {
  id: string
  title: string
  subtitle?: string
  groups?: FlowGroup[]
  nodes: FlowNodeItem[]
  edges: FlowEdgeItem[]
  steps?: FlowStep[]
  lenses?: FlowLens[]
  legend?: FlowLegendItem[]
  initialStepIndex?: number
}
