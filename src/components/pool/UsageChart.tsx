import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { UsagePoint } from '@/types/pool'

interface UsageChartProps {
  data: UsagePoint[]
}

/** 用量趋势柱状图 */
export function UsageChart({ data }: UsageChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>用量统计</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip />
            <Bar dataKey="requests" fill="#0d9488" radius={[4, 4, 0, 0]} name="请求数" />
            <Bar dataKey="tokens" fill="#14b8a6" radius={[4, 4, 0, 0]} name="Token 数" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
