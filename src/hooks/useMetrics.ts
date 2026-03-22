import { useQuery } from '@tanstack/react-query'
import { fetchMetrics, fetchServiceStatus } from '@/api/monitor'
import { POLL_INTERVAL } from '@/lib/constants'
import type { Metric, ServiceStatus } from '@/types/monitor'

/** 生成时间序列 mock 数据 */
function mockTimeSeries(hours: number, baseValue: number, variance: number) {
  const now = Date.now()
  return Array.from({ length: hours }, (_, i) => ({
    timestamp: new Date(now - (hours - i) * 3600_000).toISOString(),
    value: Math.round(baseValue + (Math.random() - 0.5) * variance),
  }))
}

const mockMetrics: Metric[] = [
  { name: 'api_latency_p95', label: 'API P95 延迟', unit: 'ms', current: 18, history: mockTimeSeries(24, 20, 15) },
  { name: 'api_success_rate', label: 'API 成功率', unit: '%', current: 99.8, history: mockTimeSeries(24, 99.5, 1) },
  { name: 'container_success', label: '容器成功率', unit: '%', current: 95, history: mockTimeSeries(24, 94, 8) },
  { name: 'im_delivery', label: 'IM 送达率', unit: '%', current: 100, history: mockTimeSeries(24, 99, 2) },
  { name: 'error_rate', label: '错误率', unit: '%', current: 0.2, history: mockTimeSeries(24, 0.3, 0.5) },
]

const mockServices: ServiceStatus[] = [
  { name: 'HappyClaw', status: 'up', latency: 12, url: 'http://localhost:3000' },
  { name: 'Guardian', status: 'up', latency: 8, url: 'http://localhost:9090' },
  { name: 'Pool', status: 'up', latency: 15, url: 'http://localhost:9091' },
  { name: 'Monitor', status: 'up', latency: 10, url: 'http://localhost:8090' },
]

export function useMetrics() {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: async () => {
      try { return await fetchMetrics() } catch { return mockMetrics }
    },
    refetchInterval: POLL_INTERVAL,
  })
}

export function useServiceStatus() {
  return useQuery({
    queryKey: ['serviceStatus'],
    queryFn: async () => {
      try { return await fetchServiceStatus() } catch { return mockServices }
    },
    refetchInterval: POLL_INTERVAL,
  })
}
