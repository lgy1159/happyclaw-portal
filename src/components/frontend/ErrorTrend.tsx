import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { ErrorTrendPoint } from '@/types/frontend'

interface ErrorTrendProps {
  data: ErrorTrendPoint[]
}

/** 错误趋势图 */
export function ErrorTrend({ data }: ErrorTrendProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>错误趋势</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="jsErrors" stroke="#ef4444" fill="#fecaca" name="JS 错误" />
            <Area type="monotone" dataKey="crashes" stroke="#f59e0b" fill="#fef3c7" name="Crash" />
            <Area type="monotone" dataKey="apiErrors" stroke="#3b82f6" fill="#dbeafe" name="API 错误" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
