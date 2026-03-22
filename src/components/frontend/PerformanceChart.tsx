import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { PerformanceMetric } from '@/types/frontend'

interface PerformanceChartProps {
  data: PerformanceMetric[]
}

/** 性能指标图（LCP / FID / CLS） */
export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Core Web Vitals</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(v) => new Date(v).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip labelFormatter={(v) => new Date(v as string).toLocaleString('zh-CN')} />
            <Legend />
            <Line type="monotone" dataKey="lcp" stroke="#0d9488" strokeWidth={2} name="LCP (ms)" dot={false} />
            <Line type="monotone" dataKey="fid" stroke="#3b82f6" strokeWidth={2} name="FID (ms)" dot={false} />
            <Line type="monotone" dataKey="ttfb" stroke="#f59e0b" strokeWidth={2} name="TTFB (ms)" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
