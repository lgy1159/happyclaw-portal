import { get } from './client'
import type { JsError, CrashReportData, PerformanceMetric, ErrorTrendPoint } from '@/types/frontend'

const BASE = '/api/frontend'

/** 获取 JS 错误列表 */
export function fetchJsErrors(): Promise<JsError[]> {
  return get<JsError[]>(`${BASE}/errors`)
}

/** 获取 Crash 报告 */
export function fetchCrashReports(): Promise<CrashReportData[]> {
  return get<CrashReportData[]>(`${BASE}/crashes`)
}

/** 获取性能指标 */
export function fetchPerformanceMetrics(): Promise<PerformanceMetric[]> {
  return get<PerformanceMetric[]>(`${BASE}/performance`)
}

/** 获取错误趋势 */
export function fetchErrorTrend(days?: number): Promise<ErrorTrendPoint[]> {
  const query = days ? `?days=${days}` : ''
  return get<ErrorTrendPoint[]>(`${BASE}/trend${query}`)
}
