import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { UsageByDimension } from '@/types/pool'

interface UsageBreakdownProps {
  data: UsageByDimension[]
  metric: 'requests' | 'tokens' | 'cost'
}

/** 颜色列表 */
const COLORS = ['#0d9488', '#06b6d4', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6', '#10b981']

/** 按维度的用量堆叠柱状图 */
export function UsageBreakdown({ data, metric }: UsageBreakdownProps) {
  const fmt = metric === 'cost'
    ? (v: number) => `$${v.toFixed(2)}`
    : (v: number) => v.toLocaleString()

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={fmt} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} width={140} />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }}
          formatter={(value) => [fmt(Number(value)), metric === 'cost' ? '花费' : metric === 'tokens' ? 'Tokens' : '请求数']}
        />
        <Bar dataKey={metric} radius={[0, 4, 4, 0]} barSize={20}>
          {data.map((_, i) => (
            <rect key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
