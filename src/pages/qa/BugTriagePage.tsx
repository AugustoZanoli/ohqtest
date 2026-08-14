import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_BUG_REPORTS } from '@/data/mockData'

type TriageStep = 'analyzing' | 'generating' | 'creating' | 'done'

const TRIAGE_STEPS = [
  { id: 'analyzing', label: 'Analisando falha do teste...', duration: 2000 },
  { id: 'generating', label: 'Gerando relatório de bug...', duration: 2500 },
  { id: 'creating', label: 'Criando issue no Jira...', duration: 1500 },
  { id: 'done', label: 'Issue criada com sucesso!', duration: 0 }
]

export default function BugTriagePage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<TriageStep>('analyzing')
  const [selectedBug, setSelectedBug] = useState(MOCK_BUG_REPORTS[0])
  const [showJiraCard, setShowJiraCard] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const startTriage = () => {
    setIsProcessing(true)
    setCurrentStep('analyzing')

    let stepIndex = 0
    const runStep = () => {
      if (stepIndex < TRIAGE_STEPS.length - 1) {
        setCurrentStep(TRIAGE_STEPS[stepIndex].id as TriageStep)
        setTimeout(() => {
          stepIndex++
          runStep()
        }, TRIAGE_STEPS[stepIndex].duration)
      } else {
        setCurrentStep('done')
        setShowJiraCard(true)
        setIsProcessing(false)
      }
    }

    runStep()
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-900/50 text-red-400 border-red-800'
      case 'high': return 'bg-orange-900/50 text-orange-400 border-orange-800'
      case 'medium': return 'bg-amber-900/50 text-amber-400 border-amber-800'
      case 'low': return 'bg-stone-800 text-stone-400 border-stone-700'
      default: return 'bg-stone-800 text-stone-400 border-stone-700'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-stone-100">Triagem Automática de Bugs</h2>
          <p className="text-stone-500 text-sm">
            A IA analisa falhas e gera relatórios completos automaticamente
          </p>
        </div>
        <button
          onClick={() => navigate('/qa/notification')}
          className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
        >
          Ver Notificação →
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bug list */}
        <div className="lg:col-span-1 space-y-2">
          <h3 className="text-xs font-medium text-stone-500 uppercase mb-2">Bugs Detectados</h3>
          {MOCK_BUG_REPORTS.map((bug) => (
            <button
              key={bug.id}
              onClick={() => {
                setSelectedBug(bug)
                setShowJiraCard(false)
                setCurrentStep('analyzing')
              }}
              className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                selectedBug.id === bug.id
                  ? 'bg-stone-800 border border-stone-700'
                  : 'bg-stone-900 border border-stone-800 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-stone-500">{bug.id}</span>
                <span className={`px-2 py-0.5 text-xs rounded border ${getSeverityColor(bug.severity)}`}>
                  {bug.severity}
                </span>
              </div>
              <p className="text-stone-200 line-clamp-2">{bug.title}</p>
            </button>
          ))}
        </div>

        {/* Bug detail / Triage flow */}
        <div className="lg:col-span-2">
          {!showJiraCard && (
            <button
              onClick={startTriage}
              disabled={isProcessing}
              className="w-full mb-4 bg-emerald-700 hover:bg-emerald-600 py-3 rounded-lg text-sm font-medium transition-colors text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processando...
                </span>
              ) : (
                'Iniciar Triagem com IA'
              )}
            </button>
          )}

          {isProcessing && (
            <div className="bg-stone-900 border border-stone-800 rounded-lg p-4 mb-4">
              <div className="space-y-2">
                {TRIAGE_STEPS.map((step) => {
                  const stepOrder = TRIAGE_STEPS.findIndex(s => s.id === step.id)
                  const currentOrder = TRIAGE_STEPS.findIndex(s => s.id === currentStep)
                  const isComplete = stepOrder < currentOrder
                  const isCurrent = step.id === currentStep

                  return (
                    <div key={step.id} className="flex items-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 text-xs ${
                        isComplete ? 'bg-emerald-700 text-white' :
                        isCurrent ? 'bg-stone-700 text-stone-300 animate-pulse' :
                        'bg-stone-800 text-stone-500'
                      }`}>
                        {isComplete ? (
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          stepOrder + 1
                        )}
                      </div>
                      <span className={`text-sm ${isComplete || isCurrent ? 'text-stone-200' : 'text-stone-500'}`}>
                        {step.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Bug report */}
          <div className="bg-stone-900 border border-stone-800 rounded-lg overflow-hidden mb-4">
            <div className="bg-stone-800 px-5 py-3 border-b border-stone-700">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-stone-500">{selectedBug.id}</span>
                  <h3 className="text-base font-semibold text-stone-100">{selectedBug.title}</h3>
                </div>
                <span className={`px-2 py-0.5 text-xs rounded border ${getSeverityColor(selectedBug.severity)}`}>
                  {selectedBug.severity}
                </span>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-4">
                <h4 className="text-xs font-medium text-stone-500 mb-1">Descrição</h4>
                <p className="text-sm text-stone-300">{selectedBug.description}</p>
              </div>

              <div className="mb-4">
                <h4 className="text-xs font-medium text-stone-500 mb-1">Passos para Reproduzir</h4>
                <ol className="space-y-1">
                  {selectedBug.steps.map((step, i) => (
                    <li key={i} className="flex items-start text-sm">
                      <span className="flex-shrink-0 w-5 h-5 bg-stone-800 rounded-full flex items-center justify-center text-xs mr-2 mt-0.5 text-stone-400">
                        {i + 1}
                      </span>
                      <span className="text-stone-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 bg-stone-800/50 rounded text-sm">
                <div>
                  <p className="text-xs text-stone-500">Teste Relacionado</p>
                  <p className="font-mono text-stone-300">TC-004</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Módulo</p>
                  <p className="text-stone-300">Checkout</p>
                </div>
              </div>
            </div>
          </div>

          {/* Jira card */}
          {showJiraCard && (
            <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-900/50 rounded flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500">Issue criada</p>
                    <p className="text-lg font-semibold text-stone-100">{selectedBug.jiraKey}</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-700 hover:bg-blue-600 rounded text-sm text-white transition-colors">
                  Abrir no Jira
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
