import { useQuery } from '@tanstack/react-query'
import { fetchHealthScore } from '@/api/monitor'
import { POLL_INTERVAL } from '@/lib/constants'
import type { HealthScore } from '@/types/monitor'

/** Mock 健康评分数据 */
const mockScore: HealthScore = {
  score: 85,
  level: 'WARNING',
  dimensions: [
    { name: 'API 可用性', score: 98, weight: 30, details: 'API 响应正常' },
    { name: 'IM 送达率', score: 95, weight: 25, details: '消息送达率正常' },
    { name: '容器健康', score: 80, weight: 20, details: '2 个容器重启过' },
    { name: '延迟', score: 72, weight: 15, details: 'P95 延迟偏高' },
    { name: '错误率', score: 90, weight: 10, details: '错误率在可接受范围' },
  ],
  timestamp: new Date().toISOString(),
}

/** 获取健康评分，带轮询和 mock 兜底 */
export function useHealthScore() {
  return useQuery({
    queryKey: ['healthScore'],
    queryFn: async () => {
      try {
        return await fetchHealthScore()
      } catch {
        return mockScore
      }
    },
    refetchInterval: POLL_INTERVAL,
  })
}
