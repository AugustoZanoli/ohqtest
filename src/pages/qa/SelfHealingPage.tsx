import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface HealingExample {
  id: string
  testName: string
  selectorBefore: string
  selectorAfter: string
  elementBefore: string
  elementAfter: string
  explanation: string
}

const MOCK_HEALING_EXAMPLES: HealingExample[] = [
  {
    id: 'HEAL-001',
    testName: 'TC-004: Checkout com cartão de crédito',
    selectorBefore: '[data-testid="checkout-button"]',
    selectorAfter: 'button[data-testid="btn-finalizar-compra"]',
    elementBefore: '<button data-testid="checkout-button">Finalizar</button>',
    elementAfter: '<button data-testid="btn-finalizar-compra" class="btn-primary">Finalizar Compra</button>',
    explanation: 'O atributo data-testid foi renomeado de "checkout-button" para "btn-finalizar-compra" no commit abc123. O seletor foi atualizado para corresponder ao novo padrão de nomenclatura do time de frontend.'
  },
  {
    id: 'HEAL-002',
    testName: 'TC-013: Checkout com endereço novo',
    selectorBefore: '#address-form input[name="zipCode"]',
    selectorAfter: '#address-form input[name="postal_code"]',
    elementBefore: '<input name="zipCode" type="text" />',
    elementAfter: '<input name="postal_code" type="text" placeholder="CEP" />',
    explanation: 'O campo de CEP teve seu atributo name alterado de "zipCode" para "postal_code" para padronização com a API de correios. O seletor foi ajustado para usar o novo nome do campo.'
  }
]

export default function SelfHealingPage() {
  const navigate = useNavigate()
  const [selectedExample, setSelectedExample] = useState<string>(MOCK_HEALING_EXAMPLES[0].id)

  const currentExample = MOCK_HEALING_EXAMPLES.find(e => e.id === selectedExample)!

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-stone-100">Self-Healing de Seletores</h2>
          <p className="text-stone-500 text-sm">
            A IA detectou seletores quebrados e corrigiu automaticamente
          </p>
        </div>
        <button
          onClick={() => navigate('/qa/triage')}
          className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
        >
          Ver Triagem →
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <p className="text-xs text-stone-500 mb-1">Seletores Corrigidos</p>
          <p className="text-2xl font-bold text-emerald-500">2</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <p className="text-xs text-stone-500 mb-1">Taxa de Sucesso</p>
          <p className="text-2xl font-bold text-emerald-500">100%</p>
        </div>
        <div className="bg-stone-900 border border-stone-800 rounded-lg p-4">
          <p className="text-xs text-stone-500 mb-1">Tempo Médio</p>
          <p className="text-2xl font-bold text-stone-300">1.2s</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Healing examples list */}
        <div className="lg:col-span-1 space-y-2">
          {MOCK_HEALING_EXAMPLES.map((example) => (
            <button
              key={example.id}
              onClick={() => setSelectedExample(example.id)}
              className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                selectedExample === example.id
                  ? 'bg-stone-800 border border-stone-700'
                  : 'bg-stone-900 border border-stone-800 hover:border-stone-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs text-stone-500">{example.id}</span>
                <span className="px-2 py-0.5 bg-emerald-900/50 text-emerald-400 text-xs rounded">
                  Corrigido
                </span>
              </div>
              <p className="text-stone-200">{example.testName}</p>
            </button>
          ))}
        </div>

        {/* Diff view */}
        <div className="lg:col-span-2">
          <div className="bg-stone-900 border border-stone-800 rounded-lg overflow-hidden">
            {/* Header */}
            <div className="bg-stone-800 px-5 py-3 border-b border-stone-700">
              <h3 className="text-sm font-medium text-stone-200">{currentExample.testName}</h3>
            </div>

            {/* Before/After */}
            <div className="grid grid-cols-2 divide-x divide-stone-800">
              {/* Before */}
              <div className="p-4">
                <div className="flex items-center mb-3">
                  <span className="px-2 py-0.5 bg-red-900/50 text-red-400 text-xs rounded">
                    Antes
                  </span>
                </div>
                
                <div className="bg-stone-950 rounded p-3 mb-3">
                  <p className="text-xs text-stone-500 mb-1">Seletor:</p>
                  <code className="text-red-400 font-mono text-xs break-all">
                    {currentExample.selectorBefore}
                  </code>
                </div>

                <div className="bg-stone-950 rounded p-3">
                  <p className="text-xs text-stone-500 mb-1">Elemento DOM:</p>
                  <pre className="text-stone-400 font-mono text-xs overflow-x-auto">
                    {currentExample.elementBefore}
                  </pre>
                </div>
              </div>

              {/* After */}
              <div className="p-4">
                <div className="flex items-center mb-3">
                  <span className="px-2 py-0.5 bg-emerald-900/50 text-emerald-400 text-xs rounded">
                    Depois
                  </span>
                </div>
                
                <div className="bg-stone-950 rounded p-3 mb-3">
                  <p className="text-xs text-stone-500 mb-1">Seletor:</p>
                  <code className="text-emerald-400 font-mono text-xs break-all">
                    {currentExample.selectorAfter}
                  </code>
                </div>

                <div className="bg-stone-950 rounded p-3">
                  <p className="text-xs text-stone-500 mb-1">Elemento DOM:</p>
                  <pre className="text-stone-400 font-mono text-xs overflow-x-auto">
                    {currentExample.elementAfter}
                  </pre>
                </div>
              </div>
            </div>

            {/* AI Explanation */}
            <div className="border-t border-stone-800 p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-stone-800 rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-500 mb-1">Análise</p>
                  <p className="text-sm text-stone-300">{currentExample.explanation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
