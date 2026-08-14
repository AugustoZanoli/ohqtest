import { useState } from 'react'
import { MOCK_REPO } from '@/data/mockData'

interface Repository {
  id: string
  name: string
  url: string
  language: string
  framework: string
  status: 'connected' | 'syncing' | 'error'
  lastSync: string
  testsCount: number
  coverage: number
}

const MOCK_REPOSITORIES: Repository[] = [
  {
    id: '1',
    name: MOCK_REPO.name,
    url: `https://github.com/${MOCK_REPO.name}`,
    language: MOCK_REPO.language,
    framework: MOCK_REPO.framework,
    status: 'connected',
    lastSync: '2 min atrás',
    testsCount: 17,
    coverage: 85
  },
  {
    id: '2',
    name: 'acme/user-service',
    url: 'https://github.com/acme/user-service',
    language: 'TypeScript',
    framework: 'Express',
    status: 'connected',
    lastSync: '15 min atrás',
    testsCount: 24,
    coverage: 92
  },
  {
    id: '3',
    name: 'acme/payment-gateway',
    url: 'https://github.com/acme/payment-gateway',
    language: 'Python',
    framework: 'FastAPI',
    status: 'syncing',
    lastSync: 'Sincronizando...',
    testsCount: 0,
    coverage: 0
  }
]

export default function RepositoriesPage() {
  const [showAddModal, setShowAddModal] = useState(false)
  const [newRepoUrl, setNewRepoUrl] = useState('')

  const getStatusColor = (status: Repository['status']) => {
    switch (status) {
      case 'connected': return 'bg-emerald-500'
      case 'syncing': return 'bg-amber-500 animate-pulse'
      case 'error': return 'bg-red-500'
    }
  }

  const getStatusText = (status: Repository['status']) => {
    switch (status) {
      case 'connected': return 'Conectado'
      case 'syncing': return 'Sincronizando'
      case 'error': return 'Erro'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-stone-100">Repositórios</h2>
          <p className="text-sm text-stone-500">Gerencie os repositórios conectados</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm transition-colors text-white flex items-center"
        >
          <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Adicionar
        </button>
      </div>

      <div className="space-y-3">
        {MOCK_REPOSITORIES.map((repo) => (
          <div key={repo.id} className="bg-stone-900 border border-stone-800 rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-stone-800 rounded flex items-center justify-center">
                  <svg className="w-5 h-5 text-stone-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-medium text-stone-200">{repo.name}</h3>
                    <div className="flex items-center space-x-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(repo.status)}`} />
                      <span className="text-xs text-stone-500">{getStatusText(repo.status)}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 mt-1.5 text-xs text-stone-500">
                    <span>{repo.language}</span>
                    <span className="text-stone-700">•</span>
                    <span>{repo.framework}</span>
                    <span className="text-stone-700">•</span>
                    <span>Sync: {repo.lastSync}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-lg font-semibold text-stone-200">{repo.coverage}%</p>
                  <p className="text-xs text-stone-600">cobertura</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-stone-300">{repo.testsCount}</p>
                  <p className="text-xs text-stone-600">testes</p>
                </div>
                <button className="p-1.5 text-stone-500 hover:text-stone-300 hover:bg-stone-800 rounded">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {repo.status === 'syncing' && (
              <div className="mt-3 pt-3 border-t border-stone-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-stone-500">Sincronizando...</span>
                  <span className="text-amber-500">65%</span>
                </div>
                <div className="w-full bg-stone-800 rounded-full h-1.5">
                  <div className="bg-amber-500 h-1.5 rounded-full animate-pulse" style={{ width: '65%' }} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add repository modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-stone-900 border border-stone-800 rounded-lg p-5 w-full max-w-md">
            <h3 className="text-base font-semibold text-stone-100 mb-4">Adicionar Repositório</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-stone-500 mb-1.5">URL do Repositório</label>
                <input
                  type="text"
                  value={newRepoUrl}
                  onChange={(e) => setNewRepoUrl(e.target.value)}
                  placeholder="https://github.com/usuario/repositorio"
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded text-sm text-stone-200 focus:outline-none focus:border-stone-600 placeholder:text-stone-600"
                />
              </div>

              <div className="bg-stone-800/50 rounded p-3">
                <p className="text-xs text-stone-500 mb-2">Permissões necessárias:</p>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex items-center text-stone-400">
                    <svg className="w-3.5 h-3.5 text-emerald-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Leitura de código
                  </li>
                  <li className="flex items-center text-stone-400">
                    <svg className="w-3.5 h-3.5 text-emerald-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Leitura de Pull Requests
                  </li>
                  <li className="flex items-center text-stone-400">
                    <svg className="w-3.5 h-3.5 text-emerald-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Webhooks (para CI/CD)
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end space-x-2 mt-5">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 border border-stone-700 rounded text-sm text-stone-300 hover:bg-stone-800 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setNewRepoUrl('')
                }}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 rounded text-sm text-white transition-colors"
              >
                Conectar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
