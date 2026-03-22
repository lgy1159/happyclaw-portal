import { useQuery } from '@tanstack/react-query'
import type { PoolToken } from '@/types/pool'

/** Token mock 数据 */
const mockTokens: PoolToken[] = [
  {
    id: 't1', name: '生产环境主 Token', key: 'hc-prod-a8f2...9e3d',
    status: 'active', groupId: 'g1', groupName: 'Claude 系列',
    quotaDaily: 50000, quotaMonthly: 1000000, quotaTotal: -1,
    usedDaily: 18200, usedMonthly: 342800, usedTotal: 1285600,
    ipWhitelist: ['10.0.0.0/8'], expiresAt: '2027-01-01T00:00:00Z',
    createdAt: '2026-01-15T00:00:00Z', lastUsedAt: new Date().toISOString(),
  },
  {
    id: 't2', name: '开发环境', key: 'hc-dev-c4d1...7b2a',
    status: 'active', groupId: 'g5', groupName: '全量 Fallback',
    quotaDaily: 10000, quotaMonthly: 200000, quotaTotal: -1,
    usedDaily: 3200, usedMonthly: 68500, usedTotal: 245000,
    ipWhitelist: [], expiresAt: '2026-12-31T00:00:00Z',
    createdAt: '2026-02-01T00:00:00Z', lastUsedAt: new Date(Date.now() - 1800_000).toISOString(),
  },
  {
    id: 't3', name: '外部合作伙伴 A', key: 'hc-ext-e9b3...1f8c',
    status: 'active', groupId: 'g2', groupName: 'GPT 系列',
    quotaDaily: 5000, quotaMonthly: 100000, quotaTotal: 500000,
    usedDaily: 1200, usedMonthly: 28900, usedTotal: 156000,
    ipWhitelist: ['203.0.113.0/24', '198.51.100.42'], expiresAt: '2026-06-30T00:00:00Z',
    createdAt: '2026-02-15T00:00:00Z', lastUsedAt: new Date(Date.now() - 3600_000).toISOString(),
  },
  {
    id: 't4', name: '测试用 Token', key: 'hc-test-f1a2...3c4d',
    status: 'disabled', groupId: 'g4', groupName: '国产模型',
    quotaDaily: 1000, quotaMonthly: 20000, quotaTotal: 50000,
    usedDaily: 0, usedMonthly: 12400, usedTotal: 38200,
    ipWhitelist: [], expiresAt: '2026-04-01T00:00:00Z',
    createdAt: '2026-03-01T00:00:00Z', lastUsedAt: '2026-03-20T10:00:00Z',
  },
  {
    id: 't5', name: '已过期 Token', key: 'hc-old-d5e6...7f8g',
    status: 'expired', groupId: 'g3', groupName: 'Gemini 系列',
    quotaDaily: 2000, quotaMonthly: 50000, quotaTotal: 100000,
    usedDaily: 0, usedMonthly: 0, usedTotal: 89500,
    ipWhitelist: [], expiresAt: '2026-03-15T00:00:00Z',
    createdAt: '2026-01-20T00:00:00Z', lastUsedAt: '2026-03-15T00:00:00Z',
  },
  {
    id: 't6', name: '内部工具链', key: 'hc-tool-a2b3...c4d5',
    status: 'active', groupId: 'g5', groupName: '全量 Fallback',
    quotaDaily: 20000, quotaMonthly: 500000, quotaTotal: -1,
    usedDaily: 8900, usedMonthly: 185000, usedTotal: 620000,
    ipWhitelist: ['172.16.0.0/12'], expiresAt: '2027-06-01T00:00:00Z',
    createdAt: '2026-02-10T00:00:00Z', lastUsedAt: new Date(Date.now() - 120_000).toISOString(),
  },
]

export function usePoolTokens() {
  return useQuery({
    queryKey: ['poolTokens'],
    queryFn: async () => mockTokens,
  })
}
