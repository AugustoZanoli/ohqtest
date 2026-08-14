import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MOCK_TEST_CASES } from '@/data/mockData'

type TestStatus = 'pending' | 'running' | 'passed' | 'failed' | 'flaky'

interface RunningTest {
  id: string
  name: string
  module: string
  status: TestStatus
  duration: number
  progress: number
}

export default function TestExecutionPage() {
  const navigate = useNavigate()
  const [tests, setTests] = useState<RunningTest[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    const initialTests: RunningTest[] = MOCK_TEST_CASES.map(tc => ({
      id: tc.id,
      name: tc.name,
      module: tc.module,
      status: 'pending',
      duration: 0,
      progress: 0
    }))
    setTests(initialTests)
  }, [])

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTests(prev => {
        const updated = prev.map(test => {
          if (test.status === 'pending' || test.status === 'running') {
            const newProgress = Math.min(100, test.progress + Math.random() * 15 + 5)
            const isComplete = newProgress >= 100
            
            let newStatus: TestStatus = test.status
            if (isComplete) {
              if (test.id === 'TC-004' || test.id === 'TC-013') {
                newStatus = 'failed'
              } else if (test.id === 'TC-007') {
                newStatus = 'flaky'
              } else {
                newStatus = 'passed'
              }
            } else {
              newStatus = 'running'
            }

            return {
              ...test,
              status: newStatus,
              progress: newProgress,
              duration: isComplete ? (Math.random() * 5 + 1) : test.duration
            }
          }
          return test
        })

        const completed = updated.filter(t => 
          t.status === 'passed' || t.status === 'failed' || t.status === 'flaky'
        ).length
        setCompletedCount(completed)

        if (completed === updated.length) {
          setIsRunning(false)
        }

        return updated
      })
    }, 200)

    return () => clearInterval(interval)
  }, [isRunning])

  const startExecution = () => {
    setIsRunning(true)
    setCompletedCount(0)
    setTests(prev => prev.map(t => ({ ...t, status: 'pending', progress: 0, duration: 0 })))
  }

  const getStatusColor = (status: TestStatus) => {
    switch (status) {
      case 'passed': return 'bg-emerald-600'
      case 'failed': return 'bg-red-600'
      case 'flaky': return 'bg-amber-500'
      case 'running': return 'bg-stone-500 animate-pulse'
      default: return 'bg-stone-700'
    }
  }

  const getStatusBg = (status: TestStatus) => {
    switch (status) {
      case 'passed': return 'bg-stone-900 border-stone-800'
      case 'failed': return 'bg-stone-900 border-red-900/50'
      case 'flaky': return 'bg-stone-900 border-amber-900/50'
      case 'running': return 'bg-stone-900 border-stone-700'
      default: return 'bg-stone-900 border-stone-800'
    }
  }

  const getStatusText = (status: TestStatus) => {
    switch (status) {
      case 'passed': return 'Passou'
      case 'failed': return 'Falhou'
      case 'flaky': return 'Flaky'
      case 'running': return 'Executando...'
      default: return 'Aguardando'
    }
  }

  const passed = tests.filter(t => t.status === 'passed').length
  const failed = tests.filter(t => t.status === 'failed').length
  const flaky = tests.filter(t => t.status === 'flaky').length
  const allDone = completedCount === tests.length

  return (
    <div>
      {/* Summary bar */}
      <div className="bg-stone-900 border border-stone-800 rounded-lg p-5 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-stone-100 mb-1">Execução da Suíte</h2>
            <p className="text-stone-500 text-sm">
              {tests.length} testes • {completedCount}/{tests.length} concluídos
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-500">{passed}</p>
              <p className="text-xs text-stone-500">Passou</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-500">{failed}</p>
              <p className="text-xs text-stone-500">Falhou</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-amber-500">{flaky}</p>
              <p className="text-xs text-stone-500">Flaky</p>
            </div>
            
            {!isRunning && !allDone && (
              <button
                onClick={startExecution}
                className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
              >
                Iniciar Execução
              </button>
            )}
            
            {allDone && (
              <button
                onClick={() => navigate('/qa/healing')}
                className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
              >
                Ver Self-Healing →
              </button>
            )}
          </div>
        </div>

        {isRunning && (
          <div className="mt-4">
            <div className="w-full bg-stone-800 rounded-full h-1.5">
              <div
                className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${(completedCount / tests.length) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Test grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {tests.map((test) => (
          <div
            key={test.id}
            className={`border rounded-lg p-3 transition-all ${getStatusBg(test.status)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-stone-500">{test.id}</span>
              <div className="flex items-center space-x-1.5">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(test.status)}`} />
                <span className="text-xs text-stone-400">{getStatusText(test.status)}</span>
              </div>
            </div>

            <h3 className="text-sm font-medium text-stone-200 mb-1 line-clamp-2">{test.name}</h3>
            <p className="text-xs text-stone-500 mb-2">{test.module}</p>

            {(test.status === 'running' || test.status === 'pending') && (
              <div className="w-full bg-stone-800 rounded-full h-1">
                <div
                  className={`h-1 rounded-full transition-all duration-200 ${
                    test.status === 'running' ? 'bg-stone-500' : 'bg-stone-700'
                  }`}
                  style={{ width: `${test.progress}%` }}
                />
              </div>
            )}

            {(test.status === 'passed' || test.status === 'failed' || test.status === 'flaky') && (
              <p className="text-xs text-stone-500">
                {test.duration.toFixed(1)}s
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Failure details */}
      {allDone && failed > 0 && (
        <div className="mt-6 bg-stone-900 border border-red-900/30 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-red-400 mb-3">
            Testes com Falha ({failed})
          </h3>
          <div className="space-y-2">
            {tests.filter(t => t.status === 'failed').map(test => (
              <div key={test.id} className="bg-stone-800 rounded p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs text-stone-300">{test.id}: {test.name}</span>
                </div>
                <p className="text-xs text-stone-500">
                  Elemento não encontrado: <code className="bg-stone-900 px-1.5 py-0.5 rounded text-stone-400">[data-testid="checkout-button"]</code>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-stone-500">
            A IA irá analisar as falhas e aplicar self-healing nos seletores quebrados...
          </p>
        </div>
      )}
    </div>
  )
}
