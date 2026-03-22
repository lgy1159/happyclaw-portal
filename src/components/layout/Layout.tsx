import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

/** 页面标题映射 */
const titleMap: Record<string, string> = {
  '/': '仪表盘',
  '/monitor': '监控详情',
  '/alerts': '告警管理',
  '/pool': '号池管理',
  '/guardian': '网关管理',
  '/chaos': '安全测试',
  '/frontend': '前端监控',
}

export function Layout() {
  const location = useLocation()
  const title = titleMap[location.pathname] ?? 'HappyClaw 运维门户'

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="ml-56">
        <Header title={title} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
