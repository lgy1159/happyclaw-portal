import { useState } from 'react'
import { Plus, Zap, DollarSign, Clock, Activity } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ChannelTable } from '@/components/pool/ChannelTable'
import { ChannelForm } from '@/components/pool/ChannelForm'
import { useChannels } from '@/hooks/useChannels'

/** 渠道管理页（参考 New-API 设计） */
export function PoolChannelsPage() {
  const { data: channels } = useChannels()
  const [dialogOpen, setDialogOpen] = useState(false)

  const list = channels ?? []
  const activeCount = list.filter((c) => c.status === 'active').length
  const totalBalance = list.reduce((s, c) => s + c.balance, 0)
  const todayCost = list.reduce((s, c) => s + c.costToday, 0)
  const todayRequests = list.reduce((s, c) => s + c.usageToday, 0)

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 概览卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">活跃渠道</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{activeCount}<span className="text-base font-normal text-slate-400">/{list.length}</span></p>
              </div>
              <div className="rounded-lg bg-green-50 p-2.5"><Activity className="h-5 w-5 text-green-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">总余额</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">${totalBalance.toFixed(2)}</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-2.5"><DollarSign className="h-5 w-5 text-teal-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日花费</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">${todayCost.toFixed(2)}</p>
              </div>
              <div className="rounded-lg bg-amber-50 p-2.5"><DollarSign className="h-5 w-5 text-amber-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日请求</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{todayRequests.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2.5"><Zap className="h-5 w-5 text-blue-600" /></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 渠道列表 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>渠道列表</CardTitle>
            <p className="text-sm text-slate-500 mt-1">管理 API Key 渠道，配置模型、权重和速率限制</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1" />添加渠道</Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl">
              <DialogHeader><DialogTitle>添加渠道</DialogTitle></DialogHeader>
              <ChannelForm onSubmit={() => setDialogOpen(false)} onCancel={() => setDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <ChannelTable channels={list} />
        </CardContent>
      </Card>
    </div>
  )
}
