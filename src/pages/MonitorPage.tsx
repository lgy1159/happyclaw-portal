import { MetricChart } from '@/components/monitor/MetricChart'
import { ScoreHistory } from '@/components/monitor/ScoreHistory'
import { DimensionBreakdown } from '@/components/monitor/DimensionBreakdown'
import { useMetrics } from '@/hooks/useMetrics'
import { useHealthScore } from '@/hooks/useHealthScore'

/** 监控详情页 */
export function MonitorPage() {
  const { data: metrics } = useMetrics()
  const { data: health } = useHealthScore()

  // Mock 评分历史
  const scoreHistory = Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 3600_000).toISOString(),
    score: Math.round(80 + Math.random() * 15),
  }))

  return (
    <div className="space-y-6">
      {/* 雷达图 + 评分趋势 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DimensionBreakdown dimensions={health?.dimensions ?? []} />
        <ScoreHistory data={scoreHistory} />
      </div>

      {/* 指标图表 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(metrics ?? []).map((metric) => (
          <MetricChart
            key={metric.name}
            title={metric.label}
            data={metric.history}
            unit={metric.unit}
          />
        ))}
      </div>
    </div>
  )
}
