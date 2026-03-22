import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { DimensionScore } from '@/types/monitor'

interface DimensionBreakdownProps {
  dimensions: DimensionScore[]
}

/** 5 维评分雷达图 */
export function DimensionBreakdown({ dimensions }: DimensionBreakdownProps) {
  const data = dimensions.map((d) => ({
    dimension: d.name,
    score: d.score,
    fullMark: 100,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>维度评分</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 12, fill: '#64748b' }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <Radar
              name="评分"
              dataKey="score"
              stroke="#0d9488"
              fill="#0d9488"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
        {/* 维度详情列表 */}
        <div className="mt-4 space-y-2">
          {dimensions.map((d) => (
            <div key={d.name} className="flex items-center justify-between text-sm">
              <span className="text-slate-600">{d.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{d.score}</span>
                <span className="text-xs text-slate-400">权重 {d.weight}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
