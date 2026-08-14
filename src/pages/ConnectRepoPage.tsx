import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MOCK_REPO } from '@/data/mockData'

export default function ConnectRepoPage() {
  const navigate = useNavigate()
  const [repoName, setRepoName] = useState(MOCK_REPO.name)
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = () => {
    setIsConnecting(true)
    // Simula conexão
    setTimeout(() => {
      navigate('/generate')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-xl">
            Q
          </div>
          <span className="text-xl font-bold">Óhqtest</span>
        </Link>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-lg w-full">
          {/* Progress indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div className="w-20 h-1 bg-indigo-600" />
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center font-bold text-gray-500">
                2
              </div>
              <div className="w-20 h-1 bg-gray-800" />
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center font-bold text-gray-500">
                3
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h1 className="text-2xl font-bold mb-2">Conectar Repositório</h1>
            <p className="text-gray-400 mb-6">
              Aponte para o repositório que deseja analisar. A Óhqtest irá ler 
              a estrutura do projeto e gerar testes automaticamente.
            </p>

            {/* GitHub-style input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Repositório
              </label>
              <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
                <span className="px-4 py-3 bg-gray-700 text-gray-400 border-r border-gray-600">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </span>
                <input
                  type="text"
                  value={repoName}
                  onChange={(e) => setRepoName(e.target.value)}
                  className="flex-1 px-4 py-3 bg-transparent outline-none"
                  placeholder="owner/repository"
                />
              </div>
            </div>

            {/* Repo preview */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">Prévia do repositório</span>
                <span className="px-2 py-1 bg-green-900/50 text-green-400 text-xs rounded-full">
                  Acessível
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-24">Linguagem:</span>
                  <span className="text-blue-400">{MOCK_REPO.language}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-24">Framework:</span>
                  <span>{MOCK_REPO.framework}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-gray-500 w-24">Descrição:</span>
                  <span className="text-gray-400">{MOCK_REPO.description}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex space-x-4">
              <Link
                to="/"
                className="flex-1 px-6 py-3 border border-gray-700 rounded-lg text-center hover:bg-gray-800 transition-colors"
              >
                Voltar
              </Link>
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Conectando...
                  </span>
                ) : (
                  'Conectar e Gerar Testes'
                )}
              </button>
            </div>
          </div>

          {/* Help text */}
          <p className="text-center text-gray-500 text-sm mt-4">
            Precisa de permissão?{' '}
            <a href="#" className="text-indigo-400 hover:underline">
              Veja como configurar o acesso
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
