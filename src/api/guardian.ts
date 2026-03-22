import { get } from './client'
import type { AuditLog, GuardianStats } from '@/types/guardian'

const BASE = '/api/guardian'

/** 获取审计日志（匹配 Guardian GET /admin/audit-logs） */
export function fetchAuditLogs(params?: {
  limit?: number
  offset?: number
  user_id?: string
  suspicious?: boolean
}): Promise<AuditLog[]> {
  const query = new URLSearchParams()
  if (params?.limit) query.set('limit', String(params.limit))
  if (params?.offset) query.set('offset', String(params.offset))
  if (params?.user_id) query.set('user_id', params.user_id)
  if (params?.suspicious) query.set('suspicious', 'true')
  const qs = query.toString()
  return get<AuditLog[]>(`${BASE}/admin/audit-logs${qs ? `?${qs}` : ''}`)
}

/** 获取网关统计（匹配 Guardian GET /admin/stats） */
export function fetchGuardianStats(): Promise<GuardianStats> {
  return get<GuardianStats>(`${BASE}/admin/stats`)
}
