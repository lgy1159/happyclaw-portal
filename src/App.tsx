import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Layout } from '@/components/layout/Layout'
import { DashboardPage } from '@/pages/DashboardPage'
import { MonitorPage } from '@/pages/MonitorPage'
import { AlertsPage } from '@/pages/AlertsPage'
import { PoolChannelsPage } from '@/pages/PoolChannelsPage'
import { PoolGroupsPage } from '@/pages/PoolGroupsPage'
import { PoolTokensPage } from '@/pages/PoolTokensPage'
import { PoolUsagePage } from '@/pages/PoolUsagePage'
import { GuardianPage } from '@/pages/GuardianPage'
import { GuardianSettingsPage } from '@/pages/GuardianSettingsPage'
import { ChaosPage } from '@/pages/ChaosPage'
import { FrontendMonitorPage } from '@/pages/FrontendMonitorPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/monitor" element={<MonitorPage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            {/* 号池管理 */}
            <Route path="/pool/channels" element={<PoolChannelsPage />} />
            <Route path="/pool/groups" element={<PoolGroupsPage />} />
            <Route path="/pool/tokens" element={<PoolTokensPage />} />
            <Route path="/pool/usage" element={<PoolUsagePage />} />
            {/* 安全网关 */}
            <Route path="/guardian/logs" element={<GuardianPage />} />
            <Route path="/guardian/settings" element={<GuardianSettingsPage />} />
            {/* 测试 */}
            <Route path="/chaos" element={<ChaosPage />} />
            <Route path="/frontend" element={<FrontendMonitorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
