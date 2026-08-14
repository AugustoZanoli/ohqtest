import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_REPO, MOCK_TEST_CASES, MOCK_BUG_REPORTS } from '@/data/mockData'

export default function NotificationPage() {
  const navigate = useNavigate()
  const [sent, setSent] = useState(false)

  const passed = MOCK_TEST_CASES.filter(t => t.status === 'passed').length
  const failed = MOCK_TEST_CASES.filter(t => t.status === 'failed').length
  const healed = MOCK_TEST_CASES.filter(t => t.status === 'healed').length
  const total = MOCK_TEST_CASES.length

  return (
    <div>
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-stone-100 mb-1">Notificação do Time</h2>
        <p className="text-stone-500 text-sm">
          Envie um resumo da execução para o canal do Slack
        </p>
      </div>

      {/* Slack preview */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-stone-900 border border-stone-800 rounded-lg overflow-hidden mb-6">
          {/* Slack header */}
          <div className="bg-stone-800 px-5 py-3 flex items-center border-b border-stone-700">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-stone-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/>
              </svg>
              <span className="text-sm font-medium text-stone-300">#octest-alerts</span>
            </div>
          </div>

          {/* Message preview */}
          <div className="p-5">
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 bg-emerald-800 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-white">Ó</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-medium text-sm text-stone-200">Óhqtest Bot</span>
                  <span className="text-xs text-stone-600">APP</span>
                  <span className="text-xs text-stone-600">15:45</span>
                </div>

                <div className="bg-stone-800 rounded-lg p-4 border-l-3 border-emerald-700">
                  <p className="font-semibold text-stone-100 mb-3 text-sm">
                    Relatório de Execução — {MOCK_REPO.name}
                  </p>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-stone-500 mb-2">Resumo:</p>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="bg-stone-900 rounded p-2 text-center">
                          <p className="text-lg font-bold text-emerald-500">{passed}</p>
                          <p className="text-xs text-stone-500">Passou</p>
                        </div>
                        <div className="bg-stone-900 rounded p-2 text-center">
                          <p className="text-lg font-bold text-red-500">{failed}</p>
                          <p className="text-xs text-stone-500">Falhou</p>
                        </div>
                        <div className="bg-stone-900 rounded p-2 text-center">
                          <p className="text-lg font-bold text-amber-500">{healed}</p>
                          <p className="text-xs text-stone-500">Curado</p>
                        </div>
                        <div className="bg-stone-900 rounded p-2 text-center">
                          <p className="text-lg font-bold text-stone-400">{total}</p>
                          <p className="text-xs text-stone-500">Total</p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-stone-700 pt-2">
                      <p className="text-xs text-stone-500 mb-1">Cobertura:</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-stone-700 rounded-full h-2">
                          <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '85%' }} />
                        </div>
                        <span className="text-sm font-medium text-stone-200">85%</span>
                      </div>
                    </div>

                    <div className="border-t border-stone-700 pt-2">
                      <p className="text-xs text-stone-500 mb-1">Issues Criadas:</p>
                      <ul className="space-y-1">
                        {MOCK_BUG_REPORTS.slice(0, 2).map((bug) => (
                          <li key={bug.id} className="flex items-center space-x-2 text-xs">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              bug.severity === 'critical' ? 'bg-red-500' :
                              bug.severity === 'high' ? 'bg-orange-500' :
                              'bg-amber-500'
                            }`} />
                            <span className="text-blue-400">{bug.jiraKey}</span>
                            <span className="text-stone-600">—</span>
                            <span className="text-stone-400 line-clamp-1">{bug.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-stone-700 pt-2 flex items-center justify-between">
                      <span className="text-xs text-stone-600">Duração: 2m 34s</span>
                      <button className="text-xs text-emerald-500 hover:underline">
                        Ver relatório completo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mt-2">
                  <button className="px-2 py-0.5 bg-stone-800 rounded text-xs text-stone-400 hover:bg-stone-700">
                    👍 3
                  </button>
                  <button className="px-2 py-0.5 bg-stone-800 rounded text-xs text-stone-400 hover:bg-stone-700">
                    🚀 2
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Send button */}
        <div className="flex justify-center space-x-3">
          {!sent ? (
            <>
              <button
                onClick={() => navigate('/app')}
                className="px-5 py-2 border border-stone-700 rounded-lg text-sm text-stone-300 hover:bg-stone-800 transition-colors"
              >
                Voltar ao Dashboard
              </button>
              <button
                onClick={() => setSent(true)}
                className="px-6 py-2 bg-emerald-700 hover:bg-emerald-600 rounded-lg text-sm font-medium text-white transition-colors"
              >
                Enviar Notificação
              </button>
            </>
          ) : (
            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-stone-100 mb-1">Notificação Enviada!</h3>
              <p className="text-sm text-stone-500 mb-4">O time foi notificado.</p>
              <button
                onClick={() => navigate('/app')}
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-600 rounded-lg text-sm text-white transition-colors"
              >
                Voltar ao Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
