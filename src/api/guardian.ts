import { get } from './client'
import type { AuditLog, Session, Fingerprint } from '@/types/guardian'

const BASE = '/api/guardian'

/** 获取审计日志 */
export function fetchAuditLogs(params?: {
  page?: number
  limit?: number
  action?: string
}): Promise<{ logs: AuditLog[]; total: number }> {
  const query = new URLSearchParams()
  if (params?.page) query.set('page', String(params.page))
  if (params?.limit) query.set('limit', String(params.limit))
  if (params?.action) query.set('action', params.action)
  return get(`${BASE}/admin/audit-logs?${query}`)
}

/** 获取活跃会话 */
export function fetchSessions(): Promise<Session[]> {
  return get<Session[]>(`${BASE}/admin/sessions`)
}

/** 获取指纹列表 */
export function fetchFingerprints(): Promise<Fingerprint[]> {
  return get<Fingerprint[]>(`${BASE}/admin/fingerprints`)
}

/** 获取网关统计 */
export function fetchGuardianStats(): Promise<{
  totalRequests: number
  blockedRequests: number
  activeSessions: number
  suspiciousFingerprints: number
}> {
  return get(`${BASE}/admin/stats`)
}
