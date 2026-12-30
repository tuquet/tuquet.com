import type { Component } from 'vue'
import type { FlowIconKey, FlowTone } from '~/types/flow-diagram'
import {
  Activity,
  AlertTriangle,
  Ban,
  BarChart3,
  Box,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Factory,
  FileCheck2,
  Layers,
  MessageSquare,
  Package,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  UserCheck,
  Workflow,
} from '@lucide/vue'

export const flowIconMap: Record<FlowIconKey, Component> = {
  chat: MessageSquare,
  gateway: Cpu,
  search: Search,
  graph: Share2,
  shield: ShieldCheck,
  llm: Sparkles,
  db: Database,
  queue: Workflow,
  sync: RefreshCw,
  cron: Clock,
  gate: UserCheck,
  ops: BarChart3,
  user: User,
  order: ShoppingBag,
  item: Package,
  sku: Box,
  issue: AlertTriangle,
  supplier: Factory,
  batch: Layers,
  symptom: Activity,
  policy: FileCheck2,
  case: CheckCircle2,
  block: Ban,
}

export interface ToneStyle {
  accent: string
  softBg: string
  ring: string
}

export const flowToneLight: Record<FlowTone, ToneStyle> = {
  primary: { accent: '#0284c7', softBg: 'rgba(2, 132, 199, 0.10)', ring: 'rgba(2, 132, 199, 0.35)' },
  secondary: { accent: '#52525b', softBg: 'rgba(82, 82, 91, 0.10)', ring: 'rgba(82, 82, 91, 0.30)' },
  info: { accent: '#0284c7', softBg: 'rgba(2, 132, 199, 0.10)', ring: 'rgba(2, 132, 199, 0.35)' },
  warning: { accent: '#b45309', softBg: 'rgba(217, 119, 6, 0.12)', ring: 'rgba(217, 119, 6, 0.35)' },
  danger: { accent: '#dc2626', softBg: 'rgba(220, 38, 38, 0.10)', ring: 'rgba(220, 38, 38, 0.35)' },
  success: { accent: '#047857', softBg: 'rgba(5, 150, 105, 0.11)', ring: 'rgba(5, 150, 105, 0.35)' },
}

export const flowToneDark: Record<FlowTone, ToneStyle> = {
  primary: { accent: '#38bdf8', softBg: 'rgba(56, 189, 248, 0.14)', ring: 'rgba(56, 189, 248, 0.40)' },
  secondary: { accent: '#a1a1aa', softBg: 'rgba(161, 161, 170, 0.14)', ring: 'rgba(161, 161, 170, 0.35)' },
  info: { accent: '#38bdf8', softBg: 'rgba(56, 189, 248, 0.14)', ring: 'rgba(56, 189, 248, 0.40)' },
  warning: { accent: '#fbbf24', softBg: 'rgba(251, 191, 36, 0.14)', ring: 'rgba(251, 191, 36, 0.40)' },
  danger: { accent: '#f87171', softBg: 'rgba(248, 113, 113, 0.14)', ring: 'rgba(248, 113, 113, 0.40)' },
  success: { accent: '#34d399', softBg: 'rgba(52, 211, 153, 0.14)', ring: 'rgba(52, 211, 153, 0.40)' },
}

export function getToneStyle(tone: FlowTone | undefined, dark: boolean): ToneStyle {
  const key = tone || 'info'
  return dark ? flowToneDark[key] : flowToneLight[key]
}
