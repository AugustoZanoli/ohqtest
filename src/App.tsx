import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/dashboard/DashboardPage'
import RepositoriesPage from './pages/settings/RepositoriesPage'
import IntegrationsPage from './pages/settings/IntegrationsPage'
import ReportsPage from './pages/reports/ReportsPage'
import ExecutionsPage from './pages/reports/ExecutionsPage'
import BugsPage from './pages/reports/BugsPage'
import TestGenerationPage from './pages/qa/TestGenerationPage'
import TestExecutionPage from './pages/qa/TestExecutionPage'
import SelfHealingPage from './pages/qa/SelfHealingPage'
import BugTriagePage from './pages/qa/BugTriagePage'
import NotificationPage from './pages/qa/NotificationPage'

export default function App() {
  return (
    <Routes>
      {/* Public landing */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Client area */}
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="repositories" element={<RepositoriesPage />} />
        <Route path="integrations" element={<IntegrationsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="executions" element={<ExecutionsPage />} />
        <Route path="bugs" element={<BugsPage />} />
      </Route>

      {/* QA Flow - Demonstração completa */}
      <Route path="/qa" element={<AppLayout />}>
        <Route path="generate" element={<TestGenerationPage />} />
        <Route path="execute" element={<TestExecutionPage />} />
        <Route path="healing" element={<SelfHealingPage />} />
        <Route path="triage" element={<BugTriagePage />} />
        <Route path="notification" element={<NotificationPage />} />
      </Route>
    </Routes>
  )
}
