import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, XCircle, SkipForward } from 'lucide-react'
import type { TestSummaryData } from '@/types/chaos'

interface TestSummaryProps {
  summary: TestSummaryData
}

/** 测试概览卡片 */
export function TestSummary({ summary }: TestSummaryProps) {
  const passRate = summary.total > 0 ? ((summary.passed / summary.total) * 100).toFixed(1) : '0'

  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-center mb-4">
          <p className="text-3xl font-bold text-slate-900">{passRate}%</p>
          <p className="text-sm text-slate-500">通过率</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center gap-1">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-lg font-semibold text-green-600">{summary.passed}</span>
            <span className="text-xs text-slate-500">通过</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <XCircle className="h-5 w-5 text-red-500" />
            <span className="text-lg font-semibold text-red-600">{summary.failed}</span>
            <span className="text-xs text-slate-500">失败</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <SkipForward className="h-5 w-5 text-slate-400" />
            <span className="text-lg font-semibold text-slate-500">{summary.skipped}</span>
            <span className="text-xs text-slate-500">跳过</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 text-center mt-4">
          总计 {summary.total} 项 · 耗时 {(summary.duration / 1000).toFixed(1)}s
        </p>
      </CardContent>
    </Card>
  )
}
