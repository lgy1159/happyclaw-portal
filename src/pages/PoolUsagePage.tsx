import { useState } from 'react'
import { Zap, Coins, DollarSign, TrendingUp } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { UsageTrendChart } from '@/components/pool/UsageTrendChart'
import { UsageBreakdown } from '@/components/pool/UsageBreakdown'
import { RequestLogStream } from '@/components/pool/RequestLogStream'
import { usePoolUsageTrend, usePoolUsageByChannel, usePoolUsageByModel, useRequestLogs } from '@/hooks/usePoolUsage'

/** 用量分析页 */
export function PoolUsagePage() {
  const [trendDays, setTrendDays] = useState(7)
  const [metric, setMetric] = useState<'requests' | 'tokens' | 'cost'>('requests')
  const { data: trend } = usePoolUsageTrend(trendDays)
  const { data: byChannel } = usePoolUsageByChannel()
  const { data: byModel } = usePoolUsageByModel()
  const { data: logs } = useRequestLogs()

  const todayData = (trend ?? []).at(-1)

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 总览卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日请求</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{todayData?.requests.toLocaleString() ?? '-'}</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-2.5"><Zap className="h-5 w-5 text-teal-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日 Token</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{todayData ? `${(todayData.tokens / 1000).toFixed(1)}k` : '-'}</p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-2.5"><Coins className="h-5 w-5 text-cyan-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日花费</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">${todayData?.cost.toFixed(2) ?? '-'}</p>
              </div>
              <div className="rounded-lg bg-indigo-50 p-2.5"><DollarSign className="h-5 w-5 text-indigo-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">本月累计</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  ${(trend ?? []).reduce((s, d) => s + d.cost, 0).toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg bg-amber-50 p-2.5"><TrendingUp className="h-5 w-5 text-amber-600" /></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 趋势图 */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle>用量趋势</CardTitle>
            <div className="flex items-center gap-2">
              {/* 指标切换 */}
              <div className="flex rounded-lg border border-slate-200 overflow-hidden">
                {(['requests', 'tokens', 'cost'] as const).map((m) => (
                  <button
                    key={m}
                    className={`px-3 py-1 text-xs font-medium transition-colors ${metric === m ? 'bg-teal-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                    onClick={() => setMetric(m)}
                  >
                    {m === 'requests' ? '请求数' : m === 'tokens' ? 'Tokens' : '花费'}
                  </button>
                ))}
              </div>
              {/* 时间范围 */}
              <div className="flex rounded-lg border border-slate-200 overflow-hidden">
                {[7, 14, 30].map((d) => (
                  <button
                    key={d}
                    className={`px-3 py-1 text-xs font-medium transition-colors ${trendDays === d ? 'bg-teal-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                    onClick={() => setTrendDays(d)}
                  >
                    {d}天
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <UsageTrendChart data={trend ?? []} metric={metric} />
        </CardContent>
      </Card>

      {/* 维度分布 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">按渠道分布</CardTitle></CardHeader>
          <CardContent><UsageBreakdown data={byChannel ?? []} metric={metric} /></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">按模型分布</CardTitle></CardHeader>
          <CardContent><UsageBreakdown data={byModel ?? []} metric={metric} /></CardContent>
        </Card>
      </div>

      {/* 实时请求日志 */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">实时请求日志</CardTitle>
            <span className="text-xs text-slate-400">最近 {(logs ?? []).length} 条</span>
          </div>
        </CardHeader>
        <CardContent>
          <RequestLogStream logs={logs ?? []} />
        </CardContent>
      </Card>
    </div>
  )
}
