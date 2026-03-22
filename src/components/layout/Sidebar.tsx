import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Activity,
  Bell,
  Database,
  Shield,
  Bug,
  Monitor,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/** 导航项配置 */
const navItems = [
  { path: '/', label: '仪表盘', icon: LayoutDashboard },
  { path: '/monitor', label: '监控', icon: Activity },
  { path: '/alerts', label: '告警', icon: Bell },
  { path: '/pool', label: '号池', icon: Database },
  { path: '/guardian', label: '网关', icon: Shield },
  { path: '/chaos', label: '安全测试', icon: Bug },
  { path: '/frontend', label: '前端监控', icon: Monitor },
]

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-56 border-r border-slate-200 bg-white">
      {/* Logo 区域 */}
      <div className="flex h-14 items-center border-b border-slate-200 px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-teal-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">HC</span>
          </div>
          <span className="font-semibold text-slate-900">HappyClaw</span>
        </div>
      </div>

      {/* 导航列表 */}
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-teal-50 text-teal-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
