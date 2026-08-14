import { Link } from 'react-router-dom'
import { MOCK_COVERAGE_DATA, MOCK_TEST_CASES, MOCK_MODULES } from '@/data/mockData'

export default function DashboardPage() {
  const totalTests = MOCK_TEST_CASES.length
  const passedTests = MOCK_TEST_CASES.filter(t => t.status === 'passed').length
  const latestCoverage = MOCK_COVERAGE_DATA[MOCK_COVERAGE_DATA.length - 1].coverage
  const latestFlakiness = MOCK_COVERAGE_DATA[MOCK_COVERAGE_DATA.length - 1].flakiness

  return (
    <div>
      {/* Welcome banner */}
      <div className="bg-stone-900 border border-stone-800 rounded-lg p-5 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-stone-100 mb-1">Bem-vindo à Óhqtest</h2>
            <p className="text-sm text-stone-500">
              Seus testes automatizados rodando. Aqui está o resumo de hoje.
            </p>
          </div>
          <Link
            to="/app/reports"
            className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm transition-colors text-white"
          >
            Ver Relatórios
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500">Cobertura</span>
            <span className="text-xs text-emerald-500">↑ 45%</span>
          </div>
          <p className="text-2xl font-bold text-stone-100">{latestCoverage.toFixed(1)}%</p>
          <div className="mt-3 h-1.5 bg-stone-800 rounded-full">
            <div className="h-1.5 bg-emerald-600 rounded-full" style={{ width: `${latestCoverage}%` }} />
          </div>
        </div>

        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500">Testes Passando</span>
            <span className="text-xs text-stone-600">{totalTests} total</span>
          </div>
          <p className="text-2xl font-bold text-emerald-500">{passedTests}/{totalTests}</p>
          <div className="mt-3 flex space-x-1">
            {MOCK_TEST_CASES.slice(0, 12).map((t, i) => (
              <div
                key={i}
                className={`flex-1 h-1.5 rounded-full ${
                  t.status === 'passed' ? 'bg-emerald-600' :
                  t.status === 'failed' ? 'bg-red-600' :
                  'bg-amber-500'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500">Flakiness</span>
            <span className="text-xs text-emerald-500">↓ 13%</span>
          </div>
          <p className="text-2xl font-bold text-amber-500">{latestFlakiness.toFixed(1)}%</p>
          <p className="mt-3 text-xs text-stone-600">Testes instáveis</p>
        </div>

        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-stone-500">Última Execução</span>
            <span className="text-xs text-stone-600">há 5min</span>
          </div>
          <p className="text-2xl font-bold text-stone-200">2m 34s</p>
          <p className="mt-3 text-xs text-stone-600">Duração média</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Coverage by module */}
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-stone-200">Cobertura por Módulo</h3>
            <Link to="/app/reports" className="text-xs text-emerald-500 hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="space-y-3">
            {MOCK_MODULES.slice(0, 5).map((mod) => (
              <div key={mod.name} className="flex items-center">
                <span className="w-24 text-xs text-stone-400">{mod.name}</span>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-stone-800 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        mod.coverage >= 90 ? 'bg-emerald-600' :
                        mod.coverage >= 70 ? 'bg-stone-500' :
                        'bg-amber-500'
                      }`}
                      style={{ width: `${mod.coverage}%` }}
                    />
                  </div>
                </div>
                <span className="w-10 text-right text-xs font-mono text-stone-400">{mod.coverage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent executions */}
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-stone-200">Execuções Recentes</h3>
            <Link to="/app/executions" className="text-xs text-emerald-500 hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="space-y-2">
            {[
              { pr: '#1234', status: 'passed', time: '5min atrás', tests: 17 },
              { pr: '#1233', status: 'passed', time: '2h atrás', tests: 17 },
              { pr: '#1232', status: 'failed', time: '3h atrás', tests: 16 },
              { pr: '#1231', status: 'passed', time: '5h atrás', tests: 16 },
              { pr: '#1230', status: 'failed', time: '1d atrás', tests: 15 },
            ].map((exec, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 bg-stone-800/50 rounded">
                <div className="flex items-center space-x-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    exec.status === 'passed' ? 'bg-emerald-500' : 'bg-red-500'
                  }`} />
                  <span className="font-mono text-xs text-stone-300">{exec.pr}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-stone-600">{exec.tests} testes</span>
                  <span className="text-xs text-stone-600">{exec.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-5 bg-stone-900 border border-stone-800 rounded-lg p-4">
        <h3 className="text-sm font-medium text-stone-200 mb-3">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Link
            to="/app/repositories"
            className="flex items-center p-3 bg-stone-800 rounded hover:bg-stone-700 transition-colors"
          >
            <div className="w-9 h-9 bg-stone-700 rounded flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-stone-200">Adicionar Repositório</p>
              <p className="text-xs text-stone-500">Conectar novo repo</p>
            </div>
          </Link>

          <Link
            to="/app/bugs"
            className="flex items-center p-3 bg-stone-800 rounded hover:bg-stone-700 transition-colors"
          >
            <div className="w-9 h-9 bg-stone-700 rounded flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-stone-200">Ver Bugs Triados</p>
              <p className="text-xs text-stone-500">3 bugs abertos</p>
            </div>
          </Link>

          <Link
            to="/app/integrations"
            className="flex items-center p-3 bg-stone-800 rounded hover:bg-stone-700 transition-colors"
          >
            <div className="w-9 h-9 bg-stone-700 rounded flex items-center justify-center mr-3">
              <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-stone-200">Configurar Integrações</p>
              <p className="text-xs text-stone-500">GitHub, Jira, Slack</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
