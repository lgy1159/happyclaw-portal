import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

interface ScorePoint {
  timestamp: string
  score: number
}

interface ScoreHistoryProps {
  data: ScorePoint[]
}

/** 健康评分历史折线图 */
export function ScoreHistory({ data }: ScoreHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>健康评分趋势</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(v) => new Date(v).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              tick={{ fontSize: 12, fill: '#94a3b8' }}
            />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <Tooltip
              labelFormatter={(v) => new Date(v as string).toLocaleString('zh-CN')}
              formatter={(v) => [`${v}`, '评分']}
            />
            {/* 警戒线 */}
            <ReferenceLine y={90} stroke="#22c55e" strokeDasharray="3 3" label="HEALTHY" />
            <ReferenceLine y={70} stroke="#f59e0b" strokeDasharray="3 3" label="WARNING" />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#0d9488"
              strokeWidth={2}
              dot={{ r: 3, fill: '#0d9488' }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
