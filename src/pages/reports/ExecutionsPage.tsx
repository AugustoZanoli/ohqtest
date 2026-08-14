import { useState } from 'react'
import { MOCK_TEST_CASES } from '@/data/mockData'

interface Execution {
  id: string
  pr: string
  author: string
  status: 'passed' | 'failed'
  tests: number
  passed: number
  failed: number
  duration: string
  timestamp: string
  branch: string
}

const MOCK_EXECUTIONS: Execution[] = [
  { id: 'exec-001', pr: '#1234', author: 'joao.silva', status: 'passed', tests: 17, passed: 15, failed: 2, duration: '2m 34s', timestamp: '5min atrás', branch: 'feature/checkout' },
  { id: 'exec-002', pr: '#1233', author: 'maria.santos', status: 'passed', tests: 17, passed: 17, failed: 0, duration: '2m 28s', timestamp: '2h atrás', branch: 'fix/login' },
  { id: 'exec-003', pr: '#1232', author: 'pedro.lima', status: 'failed', tests: 16, passed: 14, failed: 2, duration: '2m 45s', timestamp: '3h atrás', branch: 'feature/pix' },
  { id: 'exec-004', pr: '#1231', author: 'ana.oliveira', status: 'passed', tests: 16, passed: 16, failed: 0, duration: '2m 20s', timestamp: '5h atrás', branch: 'refactor/user' },
  { id: 'exec-005', pr: '#1230', author: 'joao.silva', status: 'failed', tests: 15, passed: 13, failed: 2, duration: '2m 55s', timestamp: '1d atrás', branch: 'feature/discount' }
]

export default function ExecutionsPage() {
  const [selectedExecution, setSelectedExecution] = useState<string | null>(null)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-stone-100">Execuções</h2>
          <p className="text-sm text-stone-500">Histórico de execuções da suíte</p>
        </div>
        <button className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm text-white transition-colors">
          Executar Agora
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Total</p>
          <p className="text-xl font-bold text-stone-200">247</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Taxa de Sucesso</p>
          <p className="text-xl font-bold text-emerald-500">89%</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Tempo Médio</p>
          <p className="text-xl font-bold text-stone-200">2m 38s</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Última</p>
          <p className="text-xl font-bold text-stone-200">5min</p>
        </div>
      </div>

      <div className="bg-stone-900 border border-stone-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-stone-500 border-b border-stone-800">
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">PR</th>
              <th className="px-4 py-3">Branch</th>
              <th className="px-4 py-3">Autor</th>
              <th className="px-4 py-3">Resultado</th>
              <th className="px-4 py-3">Duração</th>
              <th className="px-4 py-3">Quando</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_EXECUTIONS.map((exec) => (
              <tr
                key={exec.id}
                className={`border-b border-stone-800 last:border-0 cursor-pointer hover:bg-stone-800/50 transition-colors ${
                  selectedExecution === exec.id ? 'bg-stone-800' : ''
                }`}
                onClick={() => setSelectedExecution(exec.id)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1.5">
                    <div className={`w-2 h-2 rounded-full ${
                      exec.status === 'passed' ? 'bg-emerald-500' : 'bg-red-500'
                    }`} />
                    <span className="text-xs text-stone-400">
                      {exec.status === 'passed' ? 'Passou' : 'Falhou'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs font-mono text-emerald-500">{exec.pr}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs font-mono text-stone-500">{exec.branch}</span>
                </td>
                <td className="px-4 py-3 text-xs text-stone-400">{exec.author}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1 text-xs">
                    <span className="text-emerald-500">{exec.passed}</span>
                    <span className="text-stone-600">/</span>
                    <span className="text-red-500">{exec.failed}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs font-mono text-stone-500">{exec.duration}</td>
                <td className="px-4 py-3 text-xs text-stone-600">{exec.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedExecution && (
        <div className="mt-4 bg-stone-900 border border-stone-800 rounded-lg p-4">
          <h3 className="text-sm font-medium text-stone-200 mb-3">Detalhes da Execução</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs text-stone-500 mb-2">Testes Executados</h4>
              <div className="space-y-1.5">
                {MOCK_TEST_CASES.slice(0, 6).map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-2 bg-stone-800 rounded text-xs">
                    <div className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        test.status === 'passed' ? 'bg-emerald-500' :
                        test.status === 'failed' ? 'bg-red-500' :
                        'bg-amber-500'
                      }`} />
                      <span className="font-mono text-stone-500">{test.id}</span>
                      <span className="text-stone-300">{test.name}</span>
                    </div>
                    <span className="text-stone-600">{test.duration}s</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs text-stone-500 mb-2">Métricas</h4>
              <div className="space-y-2">
                <div className="p-3 bg-stone-800 rounded">
                  <p className="text-xs text-stone-500">Duração Total</p>
                  <p className="text-lg font-semibold text-stone-200">2m 34s</p>
                </div>
                <div className="p-3 bg-stone-800 rounded">
                  <p className="text-xs text-stone-500">Cobertura</p>
                  <p className="text-lg font-semibold text-emerald-500">85%</p>
                </div>
                <div className="p-3 bg-stone-800 rounded">
                  <p className="text-xs text-stone-500">Self-Healing</p>
                  <p className="text-lg font-semibold text-stone-300">2 seletores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
