import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_TEST_CASES, MOCK_REPO } from '@/data/mockData'

const GENERATION_STEPS = [
  { id: 1, label: 'Lendo PRD...', duration: 2000 },
  { id: 2, label: 'Mapeando rotas...', duration: 1500 },
  { id: 3, label: 'Analisando componentes...', duration: 2000 },
  { id: 4, label: 'Gerando casos de teste...', duration: 3000 },
  { id: 5, label: 'Validando Gherkin...', duration: 1000 }
]

export default function TestGenerationPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [isGenerating, setIsGenerating] = useState(true)
  const [testCases, setTestCases] = useState<typeof MOCK_TEST_CASES>([])
  const [selectedTest, setSelectedTest] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState('')

  useEffect(() => {
    if (!isGenerating) return

    let stepIndex = 0
    let timeout: ReturnType<typeof setTimeout>

    const runStep = () => {
      if (stepIndex < GENERATION_STEPS.length) {
        setCurrentStep(stepIndex + 1)
        timeout = setTimeout(() => {
          stepIndex++
          runStep()
        }, GENERATION_STEPS[stepIndex].duration)
      } else {
        setIsGenerating(false)
        setTestCases(MOCK_TEST_CASES)
      }
    }

    runStep()

    return () => clearTimeout(timeout)
  }, [isGenerating])

  const handleApprove = (id: string) => {
    setTestCases(prev =>
      prev.map(tc =>
        tc.id === id ? { ...tc, status: 'passed' as const } : tc
      )
    )
  }

  const handleEdit = (id: string) => {
    const test = testCases.find(tc => tc.id === id)
    if (test) {
      setEditingId(id)
      setEditContent(test.gherkin)
    }
  }

  const handleSaveEdit = () => {
    if (editingId) {
      setTestCases(prev =>
        prev.map(tc =>
          tc.id === editingId ? { ...tc, gherkin: editContent } : tc
        )
      )
      setEditingId(null)
    }
  }

  return (
    <div>
      {isGenerating ? (
        /* Generation in progress */
        <div className="max-w-2xl mx-auto">
          <div className="bg-stone-900 border border-stone-800 rounded-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-stone-100 mb-2">Gerando Testes</h2>
              <p className="text-stone-400 text-sm">
                Analisando {MOCK_REPO.name}...
              </p>
            </div>

            <div className="space-y-3">
              {GENERATION_STEPS.map((step) => (
                <div
                  key={step.id}
                  className={`flex items-center p-3 rounded-lg transition-all ${
                    currentStep >= step.id
                      ? 'bg-stone-800 border border-stone-700'
                      : 'bg-stone-800/50 border border-stone-800'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center mr-3 text-sm ${
                      currentStep > step.id
                        ? 'bg-emerald-700 text-white'
                        : currentStep === step.id
                        ? 'bg-stone-700 text-stone-300 animate-pulse'
                        : 'bg-stone-800 text-stone-500'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      currentStep >= step.id ? 'text-stone-200' : 'text-stone-500'
                    }`}
                  >
                    {step.label}
                  </span>
                  {currentStep === step.id && (
                    <svg className="animate-spin h-4 w-4 text-stone-500 ml-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Test cases list */
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-stone-100">Casos de Teste Gerados</h2>
              <p className="text-stone-500 text-sm">
                {testCases.length} testes gerados para {MOCK_REPO.name}
              </p>
            </div>
            <button
              onClick={() => navigate('/qa/execute')}
              className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
            >
              Executar Todos →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Test list */}
            <div className="lg:col-span-1 space-y-2">
              {testCases.map((tc) => (
                <button
                  key={tc.id}
                  onClick={() => setSelectedTest(tc.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                    selectedTest === tc.id
                      ? 'bg-stone-800 border border-stone-700'
                      : 'bg-stone-900 border border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-stone-500 text-xs">{tc.id}</span>
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        tc.status === 'passed'
                          ? 'bg-emerald-900/50 text-emerald-400'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {tc.status === 'passed' ? 'Aprovado' : 'Pendente'}
                    </span>
                  </div>
                  <p className="text-stone-200">{tc.name}</p>
                  <p className="text-xs text-stone-500 mt-1">{tc.module}</p>
                </button>
              ))}
            </div>

            {/* Test detail */}
            <div className="lg:col-span-2">
              {selectedTest ? (
                <div className="bg-stone-900 border border-stone-800 rounded-lg p-5">
                  {(() => {
                    const test = testCases.find(tc => tc.id === selectedTest)
                    if (!test) return null

                    return (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-xs font-mono text-stone-500">{test.id}</span>
                            <h3 className="text-lg font-semibold text-stone-100">{test.name}</h3>
                          </div>
                          <div className="flex space-x-2">
                            {test.status !== 'passed' && (
                              <>
                                <button
                                  onClick={() => handleEdit(test.id)}
                                  className="px-3 py-1.5 border border-stone-700 rounded text-sm text-stone-300 hover:bg-stone-800 transition-colors"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleApprove(test.id)}
                                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm text-white transition-colors"
                                >
                                  Aprovar
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="bg-stone-950 rounded-lg p-4 font-mono text-xs">
                          {editingId === test.id ? (
                            <div>
                              <textarea
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                className="w-full h-48 bg-stone-900 text-emerald-400 p-3 rounded font-mono text-xs resize-none outline-none border border-stone-800 focus:border-stone-700"
                              />
                              <div className="flex justify-end space-x-2 mt-3">
                                <button
                                  onClick={() => setEditingId(null)}
                                  className="px-3 py-1.5 border border-stone-700 rounded text-sm text-stone-300 hover:bg-stone-800"
                                >
                                  Cancelar
                                </button>
                                <button
                                  onClick={handleSaveEdit}
                                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm text-white"
                                >
                                  Salvar
                                </button>
                              </div>
                            </div>
                          ) : (
                            <pre className="whitespace-pre-wrap text-stone-300 leading-relaxed">
                              {test.gherkin}
                            </pre>
                          )}
                        </div>

                        <div className="mt-3 flex items-center text-xs text-stone-500">
                          <span className="mr-3">Módulo: {test.module}</span>
                          {test.duration && <span>Duração estimada: {test.duration}s</span>}
                        </div>
                      </>
                    )
                  })()}
                </div>
              ) : (
                <div className="bg-stone-900 border border-stone-800 rounded-lg p-12 text-center">
                  <svg className="w-12 h-12 text-stone-700 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-stone-500 text-sm">
                    Selecione um teste para ver os detalhes
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
