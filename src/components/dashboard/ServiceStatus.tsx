import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ServiceStatus as ServiceStatusType } from '@/types/monitor'

interface ServiceStatusProps {
  services: ServiceStatusType[]
}

/** 服务状态列表 */
export function ServiceStatus({ services }: ServiceStatusProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>服务状态</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {services.map((service) => (
            <div key={service.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'h-2.5 w-2.5 rounded-full',
                    service.status === 'up' && 'bg-green-500',
                    service.status === 'degraded' && 'bg-amber-500',
                    service.status === 'down' && 'bg-red-500'
                  )}
                />
                <span className="text-sm font-medium text-slate-700">{service.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">{service.latency}ms</span>
                <span
                  className={cn(
                    'text-xs font-medium',
                    service.status === 'up' && 'text-green-600',
                    service.status === 'degraded' && 'text-amber-600',
                    service.status === 'down' && 'text-red-600'
                  )}
                >
                  {service.status === 'up' ? 'OK' : service.status === 'degraded' ? 'SLOW' : 'DOWN'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
