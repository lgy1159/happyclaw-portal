import { get } from './client'
import type { HealthScore, Metric, Alert, ServiceStatus } from '@/types/monitor'

const BASE = '/api/monitor'

/** 获取健康评分 */
export function fetchHealthScore(): Promise<HealthScore> {
  return get<HealthScore>(`${BASE}/score`)
}

/** 获取所有指标 */
export function fetchMetrics(): Promise<Metric[]> {
  return get<Metric[]>(`${BASE}/metrics`)
}

/** 获取告警列表 */
export function fetchAlerts(): Promise<Alert[]> {
  return get<Alert[]>(`${BASE}/alerts`)
}

/** 获取服务状态 */
export function fetchServiceStatus(): Promise<ServiceStatus[]> {
  return get<ServiceStatus[]>(`${BASE}/services`)
}
