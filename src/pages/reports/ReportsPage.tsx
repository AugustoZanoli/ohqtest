import { MOCK_COVERAGE_DATA, MOCK_MODULES, MOCK_TEST_CASES } from '@/data/mockData'

export default function ReportsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-stone-100">Relatórios</h2>
          <p className="text-sm text-stone-500">Análise detalhada da cobertura e qualidade</p>
        </div>
        <button className="px-3 py-1.5 bg-stone-800 border border-stone-700 rounded text-sm text-stone-300 hover:bg-stone-700 transition-colors">
          Exportar PDF
        </button>
      </div>

      {/* Coverage trend */}
      <div className="bg-stone-900 border border-stone-800 rounded-lg p-5 mb-5">
        <h3 className="text-sm font-medium text-stone-200 mb-4">Tendência de Cobertura (30 dias)</h3>
        <div className="h-48 relative">
          <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col justify-between text-xs text-stone-600">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>
          
          <div className="ml-10 h-full relative">
            {[0, 25, 50, 75, 100].map((y) => (
              <div
                key={y}
                className="absolute left-0 right-0 border-t border-stone-800"
                style={{ bottom: `${y}%` }}
              />
            ))}
            
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#059669"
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
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="ml-10 mt-3 flex justify-between text-xs text-stone-600">
            <span>30 dias</span>
            <span>15 dias</span>
            <span>Hoje</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Coverage by module */}
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <h3 className="text-sm font-medium text-stone-200 mb-4">Cobertura por Módulo</h3>
          <div className="space-y-3">
            {MOCK_MODULES.map((mod) => (
              <div key={mod.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-stone-400">{mod.name}</span>
                  <span className="text-xs font-mono text-stone-400">{mod.coverage}%</span>
                </div>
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
                <div className="flex items-center justify-between mt-1 text-xs text-stone-600">
                  <span>{mod.passed}/{mod.tests} testes</span>
                  <span>{mod.failed} falhas</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Test status distribution */}
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <h3 className="text-sm font-medium text-stone-200 mb-4">Distribuição de Status</h3>
          <div className="space-y-4">
            {[
              { label: 'Passou', count: MOCK_TEST_CASES.filter(t => t.status === 'passed').length, color: 'bg-emerald-600' },
              { label: 'Falhou', count: MOCK_TEST_CASES.filter(t => t.status === 'failed').length, color: 'bg-red-600' },
              { label: 'Flaky', count: MOCK_TEST_CASES.filter(t => t.status === 'flaky').length, color: 'bg-amber-500' },
              { label: 'Curado', count: MOCK_TEST_CASES.filter(t => t.status === 'healed').length, color: 'bg-stone-500' },
            ].map((item) => (
              <div key={item.label} className="flex items-center">
                <div className={`w-3 h-3 rounded ${item.color} mr-2`} />
                <span className="flex-1 text-sm text-stone-300">{item.label}</span>
                <span className="font-mono text-sm text-stone-400">{item.count}</span>
                <span className="ml-2 text-xs text-stone-600">
                  ({((item.count / MOCK_TEST_CASES.length) * 100).toFixed(0)}%)
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex h-3 rounded-full overflow-hidden">
            {MOCK_TEST_CASES.map((t, i) => (
              <div
                key={i}
                className={`flex-1 ${
                  t.status === 'passed' ? 'bg-emerald-600' :
                  t.status === 'failed' ? 'bg-red-600' :
                  t.status === 'flaky' ? 'bg-amber-500' :
                  'bg-stone-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* PR History */}
      <div className="mt-5 bg-stone-900 border border-stone-800 rounded-lg p-4">
        <h3 className="text-sm font-medium text-stone-200 mb-4">Histórico por PR</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-stone-500 border-b border-stone-800">
                <th className="pb-2 pr-4">PR</th>
                <th className="pb-2 pr-4">Autor</th>
                <th className="pb-2 pr-4">Testes</th>
                <th className="pb-2 pr-4">Passou</th>
                <th className="pb-2 pr-4">Falhou</th>
                <th className="pb-2 pr-4">Cobertura</th>
                <th className="pb-2">Tempo</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {[
                { pr: '#1234', author: 'joao.silva', tests: 17, passed: 15, failed: 2, coverage: '85%', time: '2m 34s' },
                { pr: '#1233', author: 'maria.santos', tests: 17, passed: 17, failed: 0, coverage: '84%', time: '2m 28s' },
                { pr: '#1232', author: 'pedro.lima', tests: 16, passed: 14, failed: 2, coverage: '82%', time: '2m 45s' },
                { pr: '#1231', author: 'ana.oliveira', tests: 16, passed: 16, failed: 0, coverage: '81%', time: '2m 20s' },
                { pr: '#1230', author: 'joao.silva', tests: 15, passed: 13, failed: 2, coverage: '78%', time: '2m 55s' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-stone-800 last:border-0">
                  <td className="py-2 pr-4">
                    <span className="text-emerald-500 font-mono">{row.pr}</span>
                  </td>
                  <td className="py-2 pr-4 text-stone-400">{row.author}</td>
                  <td className="py-2 pr-4 text-stone-400">{row.tests}</td>
                  <td className="py-2 pr-4 text-emerald-500">{row.passed}</td>
                  <td className="py-2 pr-4 text-red-500">{row.failed}</td>
                  <td className="py-2 pr-4 text-stone-400">{row.coverage}</td>
                  <td className="py-2 text-stone-500">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
