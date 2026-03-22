import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/lib/utils'
import type { Fingerprint } from '@/types/guardian'

interface FingerprintDetailProps {
  fingerprints: Fingerprint[]
}

/** 指纹分析详情 */
export function FingerprintDetail({ fingerprints }: FingerprintDetailProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>设备指纹</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {fingerprints.map((fp) => (
            <div key={fp.hash} className="rounded-lg border border-slate-100 p-3">
              <div className="flex items-center justify-between">
                <code className="text-xs font-mono text-slate-600">{fp.hash.slice(0, 16)}...</code>
                {fp.suspicious && <Badge variant="danger">可疑</Badge>}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-500">
                <div>IP: <span className="font-mono">{fp.ip}</span></div>
                <div>请求: {fp.requestCount}</div>
                <div>首次: {formatDateTime(fp.firstSeen)}</div>
                <div>最后: {formatDateTime(fp.lastSeen)}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
