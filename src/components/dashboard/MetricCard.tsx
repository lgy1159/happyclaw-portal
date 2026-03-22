import { Card, CardContent } from '@/components/ui/card'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: string
  icon: LucideIcon
  trend?: 'up' | 'down' | 'stable'
  trendValue?: string
  className?: string
}

/** 单个指标卡片 */
export function MetricCard({ label, value, icon: Icon, trend, trendValue, className }: MetricCardProps) {
  return (
    <Card className={cn('', className)}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
            {trend && trendValue && (
              <p className={cn(
                'text-xs mt-1',
                trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-slate-500'
              )}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
              </p>
            )}
          </div>
          <div className="rounded-lg bg-teal-50 p-2.5">
            <Icon className="h-5 w-5 text-teal-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
