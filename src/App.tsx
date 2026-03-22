import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Layout } from '@/components/layout/Layout'
import { DashboardPage } from '@/pages/DashboardPage'
import { MonitorPage } from '@/pages/MonitorPage'
import { AlertsPage } from '@/pages/AlertsPage'
import { PoolPage } from '@/pages/PoolPage'
import { GuardianPage } from '@/pages/GuardianPage'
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
            <Route path="/pool" element={<PoolPage />} />
            <Route path="/guardian" element={<GuardianPage />} />
            <Route path="/chaos" element={<ChaosPage />} />
            <Route path="/frontend" element={<FrontendMonitorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
