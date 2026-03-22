import { useQuery } from '@tanstack/react-query'
import type { ChannelGroup } from '@/types/pool'

/** 渠道组 mock 数据 */
const mockGroups: ChannelGroup[] = [
  {
    id: 'g1', name: 'Claude 系列', modelPattern: 'claude-*',
    strategy: 'weighted', channels: ['1', '6'], channelCount: 2,
    createdAt: '2026-01-12T00:00:00Z',
  },
  {
    id: 'g2', name: 'GPT 系列', modelPattern: 'gpt-*',
    strategy: 'failover', channels: ['2', '4'], channelCount: 2,
    createdAt: '2026-01-18T00:00:00Z',
  },
  {
    id: 'g3', name: 'Gemini 系列', modelPattern: 'gemini-*',
    strategy: 'round-robin', channels: ['3'], channelCount: 1,
    createdAt: '2026-02-05T00:00:00Z',
  },
  {
    id: 'g4', name: '国产模型', modelPattern: 'deepseek-*|moonshot-*|qwen-*',
    strategy: 'weighted', channels: ['5', '7'], channelCount: 2,
    createdAt: '2026-03-05T00:00:00Z',
  },
  {
    id: 'g5', name: '全量 Fallback', modelPattern: '*',
    strategy: 'failover', channels: ['1', '2', '3', '5'], channelCount: 4,
    createdAt: '2026-03-10T00:00:00Z',
  },
]

export function usePoolGroups() {
  return useQuery({
    queryKey: ['poolGroups'],
    queryFn: async () => mockGroups,
  })
}
