import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { formatDateTime } from '@/lib/utils'
import type { Session } from '@/types/guardian'

interface SessionListProps {
  sessions: Session[]
}

/** 活跃会话列表 */
export function SessionList({ sessions }: SessionListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>活跃会话 ({sessions.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">
              <div>
                <p className="text-sm font-medium text-slate-700">{session.user_id}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {session.source_ip} · {session.group_folder}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">最后活跃</p>
                <p className="text-xs text-slate-400">{formatDateTime(session.last_active_at)}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
