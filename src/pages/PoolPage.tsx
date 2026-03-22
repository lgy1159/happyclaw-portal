import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ChannelTable } from '@/components/pool/ChannelTable'
import { ChannelForm } from '@/components/pool/ChannelForm'
import { UsageChart } from '@/components/pool/UsageChart'
import { BalanceCard } from '@/components/pool/BalanceCard'
import { useChannels, useUsage } from '@/hooks/useChannels'

/** 号池管理页 */
export function PoolPage() {
  const { data: channels } = useChannels()
  const { data: usage } = useUsage()
  const [dialogOpen, setDialogOpen] = useState(false)

  const totalBalance = (channels ?? []).reduce((sum, ch) => sum + ch.balance, 0)
  const activeCount = (channels ?? []).filter((ch) => ch.status === 'active').length

  return (
    <div className="space-y-6">
      {/* 概览 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <BalanceCard
          totalBalance={totalBalance}
          activeChannels={activeCount}
          totalChannels={(channels ?? []).length}
        />
        <Card className="lg:col-span-2">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-teal-600">
                  {(channels ?? []).reduce((s, c) => s + c.usageToday, 0).toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">今日请求</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {(channels ?? []).reduce((s, c) => s + c.usageTotal, 0).toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">总请求</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{(channels ?? []).length}</p>
                <p className="text-sm text-slate-500">渠道数</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 渠道列表 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>渠道列表</CardTitle>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1" />添加渠道</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>添加渠道</DialogTitle>
              </DialogHeader>
              <ChannelForm
                onSubmit={() => setDialogOpen(false)}
                onCancel={() => setDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <ChannelTable channels={channels ?? []} />
        </CardContent>
      </Card>

      {/* 用量图表 */}
      <UsageChart data={usage ?? []} />
    </div>
  )
}
