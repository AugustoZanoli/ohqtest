import { Link, useNavigate } from 'react-router-dom'
import { MOCK_REPO, MOCK_COVERAGE_DATA, MOCK_MODULES, MOCK_TEST_CASES } from '@/data/mockData'

export default function DashboardPage() {
  const navigate = useNavigate()

  // Calculate stats from mock data
  const totalTests = MOCK_TEST_CASES.length
  const passedTests = MOCK_TEST_CASES.filter(t => t.status === 'passed').length

  const latestCoverage = MOCK_COVERAGE_DATA[MOCK_COVERAGE_DATA.length - 1].coverage
  const latestFlakiness = MOCK_COVERAGE_DATA[MOCK_COVERAGE_DATA.length - 1].flakiness
  const avgDuration = MOCK_COVERAGE_DATA.reduce((acc, d) => acc + d.avgDuration, 0) / MOCK_COVERAGE_DATA.length

  // Simple sparkline data (last 7 days)
  const last7Days = MOCK_COVERAGE_DATA.slice(-7)

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">
              Q
            </div>
            <span className="font-bold">Óhqtest</span>
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400 text-sm">{MOCK_REPO.name}</span>
            <div className="w-2 h-2 bg-green-500 rounded-full" />
          </div>
        </div>
      </header>

      {/* Progress indicator */}
      <div className="bg-gray-900/50 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-sm">
                  ✓
                </div>
                <span className="ml-2 text-sm text-green-400">Conectar</span>
              </div>
              <div className="w-16 h-1 bg-green-600" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-sm">
                  ✓
                </div>
                <span className="ml-2 text-sm text-green-400">Gerar Testes</span>
              </div>
              <div className="w-16 h-1 bg-green-600" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-sm">
                  ✓
                </div>
                <span className="ml-2 text-sm text-green-400">Executar</span>
              </div>
              <div className="w-16 h-1 bg-green-600" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-sm">
                  ✓
                </div>
                <span className="ml-2 text-sm text-green-400">Self-Healing</span>
              </div>
              <div className="w-16 h-1 bg-indigo-600" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
                  5
                </div>
                <span className="ml-2 text-sm">Dashboard</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-2">Dashboard de Cobertura</h1>
            <p className="text-gray-400">
              Visão geral da saúde dos testes do {MOCK_REPO.name}
            </p>
          </div>
          <button
            onClick={() => navigate('/triage')}
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Ver Triagem de Bugs →
          </button>
        </div>

        {/* Top metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-1">Cobertura Total</p>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold text-indigo-500">{latestCoverage.toFixed(1)}%</p>
              <span className="text-sm text-green-400">↑ 45% este mês</span>
            </div>
            {/* Mini sparkline */}
            <div className="mt-4 h-12 flex items-end space-x-1">
              {last7Days.map((d, i) => (
                <div
                  key={i}
                  className="flex-1 bg-indigo-600 rounded-t"
                  style={{ height: `${(d.coverage / 100) * 100}%` }}
                />
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-1">Testes Passando</p>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold text-green-500">{passedTests}/{totalTests}</p>
              <span className="text-sm text-gray-500">{((passedTests/totalTests)*100).toFixed(0)}%</span>
            </div>
            <div className="mt-4 flex space-x-2">
              {MOCK_TEST_CASES.slice(0, 10).map((t, i) => (
                <div
                  key={i}
                  className={`flex-1 h-3 rounded-full ${
                    t.status === 'passed' ? 'bg-green-500' :
                    t.status === 'failed' ? 'bg-red-500' :
                    t.status === 'flaky' ? 'bg-yellow-500' :
                    'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-1">Flakiness</p>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold text-yellow-500">{latestFlakiness.toFixed(1)}%</p>
              <span className="text-sm text-green-400">↓ 13% este mês</span>
            </div>
            <div className="mt-4 h-12 flex items-end space-x-1">
              {last7Days.map((d, i) => (
                <div
                  key={i}
                  className="flex-1 bg-yellow-600 rounded-t"
                  style={{ height: `${(d.flakiness / 20) * 100}%` }}
                />
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-1">Tempo Médio</p>
            <div className="flex items-end justify-between">
              <p className="text-4xl font-bold text-purple-500">{avgDuration.toFixed(1)}s</p>
              <span className="text-sm text-green-400">↓ 0.8s vs mês anterior</span>
            </div>
            <div className="mt-4 h-12 flex items-end space-x-1">
              {last7Days.map((d, i) => (
                <div
                  key={i}
                  className="flex-1 bg-purple-600 rounded-t"
                  style={{ height: `${(d.avgDuration / 6) * 100}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Coverage trend chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-6">Tendência de Cobertura (30 dias)</h2>
          <div className="h-64 relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-500">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>
            
            {/* Grid lines */}
            <div className="ml-12 h-full relative">
              {[0, 25, 50, 75, 100].map((y) => (
                <div
                  key={y}
                  className="absolute left-0 right-0 border-t border-gray-800"
                  style={{ bottom: `${y}%` }}
                />
              ))}
              
              {/* Coverage line */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="2"
                  points={MOCK_COVERAGE_DATA.map((d, i) => {
                    const x = (i / (MOCK_COVERAGE_DATA.length - 1)) * 100
                    const y = 100 - d.coverage
                    return `${x}%,${y}%`
                  }).join(' ')}
                />
                <polyline
                  fill="url(#gradient)"
                  stroke="none"
                  points={`0%,100% ${MOCK_COVERAGE_DATA.map((d, i) => {
                    const x = (i / (MOCK_COVERAGE_DATA.length - 1)) * 100
                    const y = 100 - d.coverage
                    return `${x}%,${y}%`
                  }).join(' ')} 100%,100%`}
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Data points */}
              {MOCK_COVERAGE_DATA.filter((_, i) => i % 5 === 0).map((d, i) => {
                const x = ((i * 5) / (MOCK_COVERAGE_DATA.length - 1)) * 100
                const y = 100 - d.coverage
                return (
                  <div
                    key={i}
                    className="absolute w-3 h-3 bg-indigo-500 rounded-full transform -translate-x-1.5 -translate-y-1.5"
                    style={{ left: `${x}%`, bottom: `${y}%` }}
                    title={`${d.date}: ${d.coverage.toFixed(1)}%`}
                  />
                )
              })}
            </div>
            
            {/* X-axis labels */}
            <div className="ml-12 mt-4 flex justify-between text-xs text-gray-500">
              <span>30 dias atrás</span>
              <span>15 dias</span>
              <span>Hoje</span>
            </div>
          </div>
        </div>

        {/* Coverage by module */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-6">Cobertura por Módulo</h2>
          <div className="space-y-4">
            {MOCK_MODULES.map((mod) => (
              <div key={mod.name} className="flex items-center">
                <span className="w-32 text-sm text-gray-400">{mod.name}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-800 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        mod.coverage >= 90 ? 'bg-green-500' :
                        mod.coverage >= 70 ? 'bg-indigo-500' :
                        'bg-yellow-500'
                      }`}
                      style={{ width: `${mod.coverage}%` }}
                    />
                  </div>
                </div>
                <span className="w-16 text-right text-sm font-mono">{mod.coverage}%</span>
                <span className="w-20 text-right text-xs text-gray-500">
                  {mod.passed}/{mod.tests} testes
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Test execution history */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-6">Histórico por PR</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-800">
                  <th className="pb-3 pr-4">PR</th>
                  <th className="pb-3 pr-4">Autor</th>
                  <th className="pb-3 pr-4">Testes</th>
                  <th className="pb-3 pr-4">Passou</th>
                  <th className="pb-3 pr-4">Falhou</th>
                  <th className="pb-3 pr-4">Cobertura</th>
                  <th className="pb-3">Tempo</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { pr: '#1234', author: 'joao.silva', tests: 17, passed: 15, failed: 2, coverage: '85%', time: '2m 34s' },
                  { pr: '#1233', author: 'maria.santos', tests: 17, passed: 17, failed: 0, coverage: '84%', time: '2m 28s' },
                  { pr: '#1232', author: 'pedro.lima', tests: 16, passed: 14, failed: 2, coverage: '82%', time: '2m 45s' },
                  { pr: '#1231', author: 'ana.oliveira', tests: 16, passed: 16, failed: 0, coverage: '81%', time: '2m 20s' },
                  { pr: '#1230', author: 'joao.silva', tests: 15, passed: 13, failed: 2, coverage: '78%', time: '2m 55s' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-800 last:border-0">
                    <td className="py-3 pr-4">
                      <a href="#" className="text-indigo-400 hover:underline">{row.pr}</a>
                    </td>
                    <td className="py-3 pr-4">{row.author}</td>
                    <td className="py-3 pr-4">{row.tests}</td>
                    <td className="py-3 pr-4 text-green-400">{row.passed}</td>
                    <td className="py-3 pr-4 text-red-400">{row.failed}</td>
                    <td className="py-3 pr-4">{row.coverage}</td>
                    <td className="py-3 text-gray-500">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
