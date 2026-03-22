import { useQuery } from '@tanstack/react-query'
import type { UsagePoint, UsageByDimension, RequestLog } from '@/types/pool'

/** 按日趋势 mock */
function generateTrend(days: number): UsagePoint[] {
  return Array.from({ length: days }, (_, i) => ({
    date: new Date(Date.now() - (days - 1 - i) * 86400_000).toISOString().slice(0, 10),
    requests: Math.round(2800 + Math.random() * 2000 + i * 150),
    tokens: Math.round(150000 + Math.random() * 100000 + i * 10000),
    cost: Math.round((15 + Math.random() * 10 + i * 1.2) * 100) / 100,
  }))
}

/** 按渠道维度 */
const mockByChannel: UsageByDimension[] = [
  { name: 'Claude-Primary', requests: 2480, tokens: 186000, cost: 12.85 },
  { name: 'GPT-4o-Main', requests: 1850, tokens: 142000, cost: 8.42 },
  { name: 'Gemini-Pro', requests: 620, tokens: 48000, cost: 2.15 },
  { name: 'DeepSeek-V3', requests: 380, tokens: 28000, cost: 0.76 },
  { name: 'Moonshot-v1', requests: 210, tokens: 16000, cost: 0.42 },
]

/** 按模型维度 */
const mockByModel: UsageByDimension[] = [
  { name: 'claude-sonnet-4-20250514', requests: 1820, tokens: 136000, cost: 9.52 },
  { name: 'gpt-4o', requests: 1200, tokens: 92000, cost: 5.52 },
  { name: 'gpt-4o-mini', requests: 650, tokens: 50000, cost: 2.90 },
  { name: 'claude-haiku-4-20250414', requests: 480, tokens: 36000, cost: 2.16 },
  { name: 'gemini-2.0-flash', requests: 420, tokens: 32000, cost: 1.47 },
  { name: 'deepseek-chat', requests: 380, tokens: 28000, cost: 0.76 },
  { name: 'moonshot-v1-128k', requests: 210, tokens: 16000, cost: 0.42 },
]

/** 实时请求日志 mock */
const models = ['claude-sonnet-4-20250514', 'gpt-4o', 'gpt-4o-mini', 'gemini-2.0-flash', 'deepseek-chat']
const channels = ['Claude-Primary', 'GPT-4o-Main', 'Gemini-Pro', 'DeepSeek-V3', 'Moonshot-v1']
const users = ['admin', 'user-prod', 'user-dev', 'partner-a', 'tool-chain']

const mockRequestLogs: RequestLog[] = Array.from({ length: 50 }, (_, i) => {
  const isError = Math.random() < 0.05
  return {
    id: `log-${i}`,
    timestamp: new Date(Date.now() - i * 30_000).toISOString(),
    channel: channels[Math.floor(Math.random() * channels.length)],
    model: models[Math.floor(Math.random() * models.length)],
    user: users[Math.floor(Math.random() * users.length)],
    tokens: Math.round(200 + Math.random() * 3000),
    latency: Math.round(80 + Math.random() * 600),
    status: isError ? 'error' as const : 'success' as const,
    errorMsg: isError ? 'Rate limit exceeded' : undefined,
  }
})

export function usePoolUsageTrend(days = 7) {
  return useQuery({
    queryKey: ['poolUsageTrend', days],
    queryFn: async () => generateTrend(days),
  })
}

export function usePoolUsageByChannel() {
  return useQuery({
    queryKey: ['poolUsageByChannel'],
    queryFn: async () => mockByChannel,
  })
}

export function usePoolUsageByModel() {
  return useQuery({
    queryKey: ['poolUsageByModel'],
    queryFn: async () => mockByModel,
  })
}

export function useRequestLogs() {
  return useQuery({
    queryKey: ['requestLogs'],
    queryFn: async () => mockRequestLogs,
  })
}
