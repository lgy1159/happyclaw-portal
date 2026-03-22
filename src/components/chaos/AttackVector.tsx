import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { AttackVectorData } from '@/types/chaos'

interface AttackVectorProps {
  vectors: AttackVectorData[]
}

/** 攻击向量可视化 */
export function AttackVector({ vectors }: AttackVectorProps) {
  const chartData = vectors.map((v) => ({
    category: v.category,
    blocked: v.blocked,
    passed: v.passed,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>攻击向量分析</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis dataKey="category" type="category" width={100} tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="blocked" fill="#22c55e" name="已拦截" stackId="a" />
            <Bar dataKey="passed" fill="#ef4444" name="未拦截" stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
