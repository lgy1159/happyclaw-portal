import { Card, CardContent } from '@/components/ui/card'
import { DollarSign } from 'lucide-react'

interface BalanceCardProps {
  totalBalance: number
  activeChannels: number
  totalChannels: number
}

/** 余额概览卡片 */
export function BalanceCard({ totalBalance, activeChannels, totalChannels }: BalanceCardProps) {
  return (
    <Card className="hover:-translate-y-0.5 transition-transform">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2.5">
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">总余额</p>
            <p className="text-2xl font-bold text-slate-900">${totalBalance.toFixed(2)}</p>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeChannels}/{totalChannels} 渠道活跃
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
