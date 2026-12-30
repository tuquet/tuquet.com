import type { FlowDiagramSpec } from '~/types/flow-diagram'

export type DiagramLoader = () => Promise<FlowDiagramSpec>

// Lazy dynamic imports keep each post's diagram data out of unrelated route bundles.
export const diagramRegistry: Record<string, DiagramLoader> = {
  'support-system': () => import('./neo4j-ecommerce-support').then(m => m.systemDiagramSpec),
  'support-graph': () => import('./neo4j-ecommerce-support').then(m => m.supportGraphSpec),

  'operon-spec-dag': () => import('./operon-posts').then(m => m.operonDiagrams['operon-spec-dag']),
  'operon-local-gateway': () => import('./operon-posts').then(m => m.operonDiagrams['operon-local-gateway']),
  'operon-batch-launch': () => import('./operon-posts').then(m => m.operonDiagrams['operon-batch-launch']),
  'operon-chromium-fingerprint': () => import('./operon-posts').then(m => m.operonDiagrams['operon-chromium-fingerprint']),

  'ev-60fps-pipeline': () => import('./system-posts').then(m => m.systemDiagrams['ev-60fps-pipeline']),
  'ev-100k-ingestion': () => import('./system-posts').then(m => m.systemDiagrams['ev-100k-ingestion']),
  'flash-sale-ticketing': () => import('./system-posts').then(m => m.systemDiagrams['flash-sale-ticketing']),
  'zero-trust-tunnel': () => import('./system-posts').then(m => m.systemDiagrams['zero-trust-tunnel']),
  'email-catch-all': () => import('./system-posts').then(m => m.systemDiagrams['email-catch-all']),

  'fk-k8s-request': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-k8s-request']),
  'fk-replication-outbox': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-replication-outbox']),
  'fk-camera-ai': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-camera-ai']),
  'fk-ev-dtc': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-ev-dtc']),
  'fk-crawler-solr': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-crawler-solr']),
  'fk-bitcask-log': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-bitcask-log']),
  'fk-deadlock': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-deadlock']),
  'fk-lock-wait': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-lock-wait']),
  'fk-seq-vs-index': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-seq-vs-index']),
  'fk-conn-wal': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-conn-wal']),
  'fk-tracing': () => import('./fullstack-knowledge').then(m => m.fullstackDiagrams['fk-tracing']),
}
