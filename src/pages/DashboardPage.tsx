import { Wifi, MessageSquare, Container, Clock } from 'lucide-react'
import { HealthGauge } from '@/components/dashboard/HealthGauge'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { ServiceStatus } from '@/components/dashboard/ServiceStatus'
import { AlertBanner } from '@/components/dashboard/AlertBanner'
import { useHealthScore } from '@/hooks/useHealthScore'
import { useServiceStatus } from '@/hooks/useMetrics'
import { useAlerts } from '@/hooks/useAlerts'

/** 首页仪表盘 */
export function DashboardPage() {
  const { data: health } = useHealthScore()
  const { data: services } = useServiceStatus()
  const { data: alerts } = useAlerts()

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 第一行：健康评分 + 服务状态 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="flex justify-center items-center">
          <HealthGauge score={health?.score ?? 0} />
        </div>
        <div className="lg:col-span-2">
          <ServiceStatus services={services ?? []} />
        </div>
      </div>

      {/* 第二行：关键指标卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="API 可用性"
          value="99.8%"
          icon={Wifi}
          trend="stable"
          trendValue="较昨日持平"
        />
        <MetricCard
          label="IM 送达率"
          value="100%"
          icon={MessageSquare}
          trend="up"
          trendValue="+0.5%"
        />
        <MetricCard
          label="容器成功率"
          value="95%"
          icon={Container}
          trend="down"
          trendValue="-2%"
        />
        <MetricCard
          label="P95 延迟"
          value="18ms"
          icon={Clock}
          trend="up"
          trendValue="-5ms"
        />
      </div>

      {/* 第三行：最近告警 */}
      <AlertBanner alerts={alerts ?? []} />
    </div>
  )
}
