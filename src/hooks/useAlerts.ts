import { useQuery } from '@tanstack/react-query'
import { fetchAlerts } from '@/api/monitor'
import { POLL_INTERVAL } from '@/lib/constants'
import type { Alert } from '@/types/monitor'

const mockAlerts: Alert[] = [
  {
    id: '1',
    level: 'warning',
    message: '健康评分降至 85 (WARNING)',
    source: 'Monitor',
    timestamp: new Date(Date.now() - 900_000).toISOString(),
    resolved: false,
  },
  {
    id: '2',
    level: 'info',
    message: '容器 home-user1 自动重启',
    source: 'HappyClaw',
    timestamp: new Date(Date.now() - 3600_000).toISOString(),
    resolved: true,
  },
  {
    id: '3',
    level: 'critical',
    message: 'API 延迟超过 5s',
    source: 'Monitor',
    timestamp: new Date(Date.now() - 7200_000).toISOString(),
    resolved: true,
  },
  {
    id: '4',
    level: 'info',
    message: '全部指标正常',
    source: 'Monitor',
    timestamp: new Date(Date.now() - 10800_000).toISOString(),
    resolved: true,
  },
]

export function useAlerts() {
  return useQuery({
    queryKey: ['alerts'],
    queryFn: async () => {
      try { return await fetchAlerts() } catch { return mockAlerts }
    },
    refetchInterval: POLL_INTERVAL,
  })
}
