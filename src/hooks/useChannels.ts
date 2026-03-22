import { useQuery } from '@tanstack/react-query'
import { fetchChannels, fetchUsage } from '@/api/pool'
import type { Channel, UsagePoint } from '@/types/pool'

/** 丰富的渠道 mock 数据 */
const mockChannels: Channel[] = [
  {
    id: '1', name: 'Claude-Primary', provider: 'anthropic', status: 'active',
    weight: 40, priority: 1, balance: 286.50, usageToday: 2480, usageTotal: 128600,
    costToday: 12.85, costTotal: 642.30, models: ['claude-sonnet-4-20250514', 'claude-haiku-4-20250414', 'claude-opus-4-20250514'],
    baseUrl: 'https://api.anthropic.com', apiKey: 'sk-ant-***...***Qw', rpmLimit: 60, tpmLimit: 100000,
    avgLatency: 320, createdAt: '2026-01-10T00:00:00Z', lastUsedAt: new Date().toISOString(),
    lastTestAt: new Date(Date.now() - 300_000).toISOString(), testStatus: 'success',
  },
  {
    id: '2', name: 'GPT-4o-Main', provider: 'openai', status: 'active',
    weight: 30, priority: 2, balance: 152.80, usageToday: 1850, usageTotal: 95200,
    costToday: 8.42, costTotal: 476.00, models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'],
    baseUrl: 'https://api.openai.com/v1', apiKey: 'sk-***...***Xm', rpmLimit: 500, tpmLimit: 200000,
    avgLatency: 180, createdAt: '2026-01-15T00:00:00Z', lastUsedAt: new Date().toISOString(),
    lastTestAt: new Date(Date.now() - 600_000).toISOString(), testStatus: 'success',
  },
  {
    id: '3', name: 'Gemini-Pro', provider: 'google', status: 'active',
    weight: 15, priority: 3, balance: 89.20, usageToday: 620, usageTotal: 31800,
    costToday: 2.15, costTotal: 159.00, models: ['gemini-2.0-flash', 'gemini-2.0-pro'],
    baseUrl: 'https://generativelanguage.googleapis.com', apiKey: 'AIza***...***Bk', rpmLimit: 60, tpmLimit: 120000,
    avgLatency: 250, createdAt: '2026-02-01T00:00:00Z', lastUsedAt: new Date(Date.now() - 1800_000).toISOString(),
    lastTestAt: new Date(Date.now() - 1200_000).toISOString(), testStatus: 'success',
  },
  {
    id: '4', name: 'Azure-GPT4', provider: 'azure', status: 'disabled',
    weight: 10, priority: 4, balance: 320.00, usageToday: 0, usageTotal: 12400,
    costToday: 0, costTotal: 62.00, models: ['gpt-4', 'gpt-4-32k'],
    baseUrl: 'https://hc-openai.openai.azure.com', apiKey: 'az-***...***Pm', rpmLimit: 120, tpmLimit: 80000,
    avgLatency: 0, createdAt: '2026-02-10T00:00:00Z', lastUsedAt: '2026-03-15T08:00:00Z',
    lastTestAt: '2026-03-15T08:00:00Z', testStatus: 'failed',
  },
  {
    id: '5', name: 'DeepSeek-V3', provider: 'custom', status: 'active',
    weight: 5, priority: 5, balance: 45.60, usageToday: 380, usageTotal: 8900,
    costToday: 0.76, costTotal: 17.80, models: ['deepseek-chat', 'deepseek-reasoner'],
    baseUrl: 'https://api.deepseek.com', apiKey: 'sk-***...***Ds', rpmLimit: 60, tpmLimit: 60000,
    avgLatency: 420, createdAt: '2026-03-01T00:00:00Z', lastUsedAt: new Date(Date.now() - 600_000).toISOString(),
    lastTestAt: new Date(Date.now() - 900_000).toISOString(), testStatus: 'success',
  },
  {
    id: '6', name: 'Claude-Backup', provider: 'anthropic', status: 'error',
    weight: 0, priority: 6, balance: 0, usageToday: 0, usageTotal: 5200,
    costToday: 0, costTotal: 26.00, models: ['claude-sonnet-4-20250514'],
    baseUrl: 'https://api.anthropic.com', apiKey: 'sk-ant-***...***Err', rpmLimit: 60, tpmLimit: 100000,
    avgLatency: 0, createdAt: '2026-02-20T00:00:00Z', lastUsedAt: '2026-03-18T12:00:00Z',
    lastTestAt: '2026-03-18T12:00:00Z', testStatus: 'failed',
  },
  {
    id: '7', name: 'Moonshot-v1', provider: 'custom', status: 'active',
    weight: 5, priority: 7, balance: 68.90, usageToday: 210, usageTotal: 4300,
    costToday: 0.42, costTotal: 8.60, models: ['moonshot-v1-128k'],
    baseUrl: 'https://api.moonshot.cn/v1', apiKey: 'sk-***...***Ms', rpmLimit: 30, tpmLimit: 50000,
    avgLatency: 380, createdAt: '2026-03-10T00:00:00Z', lastUsedAt: new Date(Date.now() - 3600_000).toISOString(),
    lastTestAt: new Date(Date.now() - 1800_000).toISOString(), testStatus: 'success',
  },
]

/** 7 天用量趋势 mock 数据 */
const mockUsage: UsagePoint[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() - (6 - i) * 86400_000).toISOString().slice(0, 10),
  requests: Math.round(3200 + Math.random() * 2400 + i * 200),
  tokens: Math.round(180000 + Math.random() * 120000 + i * 15000),
  cost: Math.round((18 + Math.random() * 12 + i * 1.5) * 100) / 100,
}))

export function useChannels() {
  return useQuery({
    queryKey: ['channels'],
    queryFn: async () => {
      try { return await fetchChannels() } catch { return mockChannels }
    },
  })
}

export function useUsage(channelId?: string, days?: number) {
  return useQuery({
    queryKey: ['usage', channelId, days],
    queryFn: async () => {
      try { return await fetchUsage({ channelId, days }) } catch { return mockUsage }
    },
  })
}
