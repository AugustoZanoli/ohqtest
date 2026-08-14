import { useState } from 'react'
import { MOCK_BUG_REPORTS } from '@/data/mockData'

export default function BugsPage() {
  const [selectedBug, setSelectedBug] = useState<string | null>(null)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-900/50 text-red-400 border-red-800'
      case 'high': return 'bg-orange-900/50 text-orange-400 border-orange-800'
      case 'medium': return 'bg-amber-900/50 text-amber-400 border-amber-800'
      case 'low': return 'bg-stone-800 text-stone-400 border-stone-700'
      default: return 'bg-stone-800 text-stone-400 border-stone-700'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-900/50 text-red-400'
      case 'in-progress': return 'bg-amber-900/50 text-amber-400'
      case 'resolved': return 'bg-emerald-900/50 text-emerald-400'
      default: return 'bg-stone-800 text-stone-400'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-stone-100">Bugs Triados</h2>
          <p className="text-sm text-stone-500">Bugs encontrados automaticamente</p>
        </div>
        <div className="flex items-center space-x-1.5 bg-stone-900 border border-stone-800 rounded px-3 py-1.5">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
          <span className="text-xs text-stone-400">{MOCK_BUG_REPORTS.filter(b => b.status === 'open').length} abertos</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Total</p>
          <p className="text-xl font-bold text-stone-200">{MOCK_BUG_REPORTS.length}</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Críticos</p>
          <p className="text-xl font-bold text-red-500">
            {MOCK_BUG_REPORTS.filter(b => b.severity === 'critical').length}
          </p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Em Progresso</p>
          <p className="text-xl font-bold text-amber-500">
            {MOCK_BUG_REPORTS.filter(b => b.status === 'in-progress').length}
          </p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-3">
          <p className="text-xs text-stone-500">Tempo de Triagem</p>
          <p className="text-xl font-bold text-stone-200">3.2s</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 space-y-2">
          <h3 className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-2">Lista</h3>
          {MOCK_BUG_REPORTS.map((bug) => (
            <button
              key={bug.id}
              onClick={() => setSelectedBug(bug.id)}
              className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                selectedBug === bug.id
                  ? 'bg-stone-800 border border-stone-700'
                  : 'bg-stone-900 border border-stone-800 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-stone-500">{bug.id}</span>
                <span className={`px-1.5 py-0.5 text-xs rounded border ${getSeverityColor(bug.severity)}`}>
                  {bug.severity}
                </span>
              </div>
              <p className="text-stone-200 line-clamp-2 text-xs">{bug.title}</p>
              <div className="flex items-center justify-between mt-1.5">
                <span className={`px-1.5 py-0.5 text-xs rounded ${getStatusColor(bug.status)}`}>
                  {bug.status}
                </span>
                {bug.jiraKey && (
                  <span className="text-xs text-stone-600">{bug.jiraKey}</span>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          {selectedBug ? (
            (() => {
              const bug = MOCK_BUG_REPORTS.find(b => b.id === selectedBug)
              if (!bug) return null

              return (
                <div className="bg-stone-900 border border-stone-800 rounded-lg overflow-hidden">
                  <div className="bg-stone-800 px-4 py-3 border-b border-stone-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-mono text-stone-500">{bug.id}</span>
                        <h3 className="text-sm font-semibold text-stone-100">{bug.title}</h3>
                      </div>
                      <span className={`px-2 py-0.5 text-xs rounded border ${getSeverityColor(bug.severity)}`}>
                        {bug.severity}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="mb-4">
                      <h4 className="text-xs font-medium text-stone-500 mb-1">Descrição</h4>
                      <p className="text-sm text-stone-300">{bug.description}</p>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-xs font-medium text-stone-500 mb-1">Passos para Reproduzir</h4>
                      <ol className="space-y-1">
                        {bug.steps.map((step, i) => (
                          <li key={i} className="flex items-start text-xs">
                            <span className="flex-shrink-0 w-4 h-4 bg-stone-800 rounded-full flex items-center justify-center mr-2 mt-0.5 text-stone-500">
                              {i + 1}
                            </span>
                            <span className="text-stone-400">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-2 gap-3 p-3 bg-stone-800/50 rounded text-xs">
                      <div>
                        <p className="text-stone-600">Teste</p>
                        <p className="font-mono text-stone-400">TC-004</p>
                      </div>
                      <div>
                        <p className="text-stone-600">Módulo</p>
                        <p className="text-stone-400">Checkout</p>
                      </div>
                    </div>

                    {bug.jiraKey && (
                      <div className="mt-4 p-3 bg-stone-800 border border-stone-700 rounded">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-7 h-7 bg-blue-900/50 rounded flex items-center justify-center">
                              <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-stone-500">Issue criada</p>
                              <p className="text-sm font-semibold text-stone-200">{bug.jiraKey}</p>
                            </div>
                          </div>
                          <button className="px-3 py-1.5 bg-blue-700 hover:bg-blue-600 rounded text-xs text-white transition-colors">
                            Abrir no Jira
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })()
          ) : (
            <div className="bg-stone-900 border border-stone-800 rounded-lg p-10 text-center">
              <svg className="w-12 h-12 text-stone-800 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-sm text-stone-600">Selecione um bug para ver detalhes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
