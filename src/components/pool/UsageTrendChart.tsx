import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { UsagePoint } from '@/types/pool'

interface UsageTrendChartProps {
  data: UsagePoint[]
  metric: 'requests' | 'tokens' | 'cost'
}

/** 用量趋势面积图 */
export function UsageTrendChart({ data, metric }: UsageTrendChartProps) {
  const metricConfig: Record<string, { label: string; color: string; format: (v: number) => string }> = {
    requests: { label: '请求数', color: '#0d9488', format: (v) => v.toLocaleString() },
    tokens: { label: 'Token 消耗', color: '#06b6d4', format: (v) => `${(v / 1000).toFixed(1)}k` },
    cost: { label: '花费 ($)', color: '#6366f1', format: (v) => `$${v.toFixed(2)}` },
  }

  const cfg = metricConfig[metric]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`gradient-${metric}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={cfg.color} stopOpacity={0.2} />
            <stop offset="95%" stopColor={cfg.color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} />
        <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={cfg.format} />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 13 }}
          formatter={(value) => [cfg.format(Number(value)), cfg.label]}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey={metric}
          name={cfg.label}
          stroke={cfg.color}
          strokeWidth={2}
          fill={`url(#gradient-${metric})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
