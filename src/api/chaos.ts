import { get } from './client'
import type { ChaosReport } from '@/types/chaos'

/** 获取最新混沌测试报告 */
export function fetchChaosReport(): Promise<ChaosReport> {
  return get<ChaosReport>('/api/chaos/report')
}

/** 获取历史报告列表 */
export function fetchChaosHistory(): Promise<{ id: string; timestamp: string; score: number }[]> {
  return get('/api/chaos/history')
}
