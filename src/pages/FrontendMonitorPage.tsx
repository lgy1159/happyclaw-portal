import { useQuery } from '@tanstack/react-query'
import { fetchJsErrors, fetchCrashReports, fetchPerformanceMetrics, fetchErrorTrend } from '@/api/frontend'
import { ErrorList } from '@/components/frontend/ErrorList'
import { CrashReport } from '@/components/frontend/CrashReport'
import { PerformanceChart } from '@/components/frontend/PerformanceChart'
import { ErrorTrend } from '@/components/frontend/ErrorTrend'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { JsError, CrashReportData, PerformanceMetric, ErrorTrendPoint } from '@/types/frontend'

/** Mock 数据 */
const mockErrors: JsError[] = [
  { id: 'e1', message: "TypeError: Cannot read properties of undefined (reading 'map')", stack: '', url: '/chat', line: 142, column: 23, count: 45, firstSeen: '2026-03-20T00:00:00Z', lastSeen: new Date().toISOString(), browser: 'Chrome 120' },
  { id: 'e2', message: 'RangeError: Maximum call stack size exceeded', stack: '', url: '/monitor', line: 88, column: 12, count: 12, firstSeen: '2026-03-21T00:00:00Z', lastSeen: new Date().toISOString(), browser: 'Firefox 121' },
  { id: 'e3', message: 'NetworkError: Failed to fetch', stack: '', url: '/api/health', line: 0, column: 0, count: 8, firstSeen: '2026-03-22T00:00:00Z', lastSeen: new Date().toISOString(), browser: 'Safari 17' },
]
const mockCrashes: CrashReportData[] = [
  { id: 'c1', url: '/chat/main', timestamp: new Date(Date.now() - 7200_000).toISOString(), reason: 'Out of memory', memoryUsage: 512 * 1024 * 1024, userAgent: 'Chrome 120' },
]
const mockPerf: PerformanceMetric[] = Array.from({ length: 7 }, (_, i) => ({
  timestamp: new Date(Date.now() - (6 - i) * 86400_000).toISOString(),
  lcp: Math.round(1800 + Math.random() * 400), fid: Math.round(50 + Math.random() * 30),
  cls: Math.round(5 + Math.random() * 10), ttfb: Math.round(200 + Math.random() * 100),
}))
const mockTrend: ErrorTrendPoint[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() - (6 - i) * 86400_000).toISOString().slice(0, 10),
  jsErrors: Math.round(5 + Math.random() * 20), crashes: Math.round(Math.random() * 3),
  apiErrors: Math.round(2 + Math.random() * 10),
}))

/** 前端监控页 */
export function FrontendMonitorPage() {
  const { data: errors } = useQuery({ queryKey: ['jsErrors'], queryFn: async () => { try { return await fetchJsErrors() } catch { return mockErrors } } })
  const { data: crashes } = useQuery({ queryKey: ['crashes'], queryFn: async () => { try { return await fetchCrashReports() } catch { return mockCrashes } } })
  const { data: perf } = useQuery({ queryKey: ['perf'], queryFn: async () => { try { return await fetchPerformanceMetrics() } catch { return mockPerf } } })
  const { data: trend } = useQuery({ queryKey: ['errorTrend'], queryFn: async () => { try { return await fetchErrorTrend() } catch { return mockTrend } } })

  return (
    <div className="space-y-6">
      {/* 错误趋势 + 性能 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorTrend data={trend ?? []} />
        <PerformanceChart data={perf ?? []} />
      </div>

      {/* JS 错误列表 */}
      <Card>
        <CardHeader><CardTitle>JS 错误 ({(errors ?? []).length})</CardTitle></CardHeader>
        <CardContent><ErrorList errors={errors ?? []} /></CardContent>
      </Card>

      {/* Crash 报告 */}
      <CrashReport reports={crashes ?? []} />
    </div>
  )
}
