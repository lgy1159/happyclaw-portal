import { useQuery } from '@tanstack/react-query'
import { fetchChannels, fetchUsage } from '@/api/pool'
import type { Channel, UsagePoint } from '@/types/pool'

const mockChannels: Channel[] = [
  {
    id: '1', name: 'OpenAI-Primary', provider: 'openai', status: 'active',
    weight: 50, balance: 120.50, usageToday: 1280, usageTotal: 45600,
    createdAt: '2026-01-15T00:00:00Z', lastUsedAt: new Date().toISOString(),
  },
  {
    id: '2', name: 'Anthropic-Main', provider: 'anthropic', status: 'active',
    weight: 30, balance: 85.20, usageToday: 860, usageTotal: 32100,
    createdAt: '2026-02-01T00:00:00Z', lastUsedAt: new Date().toISOString(),
  },
  {
    id: '3', name: 'Azure-Backup', provider: 'azure', status: 'disabled',
    weight: 20, balance: 200.00, usageToday: 0, usageTotal: 8900,
    createdAt: '2026-02-10T00:00:00Z', lastUsedAt: '2026-03-15T00:00:00Z',
  },
]

const mockUsage: UsagePoint[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() - (6 - i) * 86400_000).toISOString().slice(0, 10),
  requests: Math.round(800 + Math.random() * 600),
  tokens: Math.round(50000 + Math.random() * 30000),
  cost: Math.round((5 + Math.random() * 3) * 100) / 100,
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
