import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

/** 页面标题映射 */
const titleMap: Record<string, string> = {
  '/': '仪表盘',
  '/monitor': '监控中心',
  '/alerts': '告警管理',
  '/pool/channels': '渠道管理',
  '/pool/groups': '渠道组',
  '/pool/tokens': 'Token 管理',
  '/pool/usage': '用量分析',
  '/guardian/logs': '审计日志',
  '/guardian/settings': '安全设置',
  '/chaos': '安全测试',
  '/frontend': '前端监控',
}

/** 面包屑映射 */
const breadcrumbMap: Record<string, string[]> = {
  '/': ['仪表盘'],
  '/monitor': ['监控中心'],
  '/alerts': ['告警管理'],
  '/pool/channels': ['号池管理', '渠道管理'],
  '/pool/groups': ['号池管理', '渠道组'],
  '/pool/tokens': ['号池管理', 'Token 管理'],
  '/pool/usage': ['号池管理', '用量分析'],
  '/guardian/logs': ['安全网关', '审计日志'],
  '/guardian/settings': ['安全网关', '安全设置'],
  '/chaos': ['测试', '安全测试'],
  '/frontend': ['测试', '前端监控'],
}

export function Layout() {
  const location = useLocation()
  const title = titleMap[location.pathname] ?? 'HappyClaw 运维门户'
  const breadcrumbs = breadcrumbMap[location.pathname] ?? [title]

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="lg:ml-56">
        <Header title={title} breadcrumbs={breadcrumbs} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
