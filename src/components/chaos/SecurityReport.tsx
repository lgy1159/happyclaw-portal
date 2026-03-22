import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Shield, AlertTriangle } from 'lucide-react'
import type { Vulnerability } from '@/types/chaos'

interface SecurityReportProps {
  vulnerabilities: Vulnerability[]
}

/** 安全测试报告概览 */
export function SecurityReport({ vulnerabilities }: SecurityReportProps) {
  const counts = {
    critical: vulnerabilities.filter((v) => v.severity === 'critical').length,
    high: vulnerabilities.filter((v) => v.severity === 'high').length,
    medium: vulnerabilities.filter((v) => v.severity === 'medium').length,
    low: vulnerabilities.filter((v) => v.severity === 'low').length,
  }
  const openCount = vulnerabilities.filter((v) => v.status === 'open').length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-teal-600" />
          安全报告
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-red-50 p-3 text-center">
            <p className="text-2xl font-bold text-red-600">{counts.critical}</p>
            <p className="text-xs text-red-500">严重</p>
          </div>
          <div className="rounded-lg bg-amber-50 p-3 text-center">
            <p className="text-2xl font-bold text-amber-600">{counts.high}</p>
            <p className="text-xs text-amber-500">高危</p>
          </div>
          <div className="rounded-lg bg-blue-50 p-3 text-center">
            <p className="text-2xl font-bold text-blue-600">{counts.medium}</p>
            <p className="text-xs text-blue-500">中危</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="text-2xl font-bold text-slate-600">{counts.low}</p>
            <p className="text-xs text-slate-500">低危</p>
          </div>
        </div>
        {openCount > 0 && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 p-3">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span className="text-sm text-amber-700">{openCount} 个未修复漏洞</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
