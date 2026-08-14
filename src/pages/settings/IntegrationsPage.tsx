import { useState } from 'react'

interface Integration {
  id: string
  name: string
  description: string
  icon: string
  status: 'connected' | 'disconnected'
  category: 'version-control' | 'ci-cd' | 'project-management' | 'notification'
}

const INTEGRATIONS: Integration[] = [
  { id: 'github', name: 'GitHub', description: 'Conecte seus repositórios para análise automática', icon: '🐙', status: 'connected', category: 'version-control' },
  { id: 'gitlab', name: 'GitLab', description: 'Integre com repositórios GitLab', icon: '🦊', status: 'disconnected', category: 'version-control' },
  { id: 'bitbucket', name: 'Bitbucket', description: 'Conecte repositórios Bitbucket', icon: '🪣', status: 'disconnected', category: 'version-control' },
  { id: 'jira', name: 'Jira', description: 'Issues criadas automaticamente para bugs', icon: '📋', status: 'connected', category: 'project-management' },
  { id: 'linear', name: 'Linear', description: 'Alternativa moderna ao Jira', icon: '⚡', status: 'disconnected', category: 'project-management' },
  { id: 'slack', name: 'Slack', description: 'Notificações em tempo real', icon: '💬', status: 'connected', category: 'notification' },
  { id: 'teams', name: 'Microsoft Teams', description: 'Notificações via Teams', icon: '👥', status: 'disconnected', category: 'notification' },
  { id: 'github-actions', name: 'GitHub Actions', description: 'Execute testes no CI/CD do GitHub', icon: '⚙️', status: 'connected', category: 'ci-cd' },
  { id: 'gitlab-ci', name: 'GitLab CI', description: 'Integre com pipelines GitLab', icon: '🔄', status: 'disconnected', category: 'ci-cd' }
]

const CATEGORY_LABELS: Record<string, string> = {
  'version-control': 'Controle de Versão',
  'ci-cd': 'CI/CD',
  'project-management': 'Gestão de Projetos',
  'notification': 'Notificações'
}

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState(INTEGRATIONS)

  const toggleIntegration = (id: string) => {
    setIntegrations(prev =>
      prev.map(int =>
        int.id === id
          ? { ...int, status: int.status === 'connected' ? 'disconnected' : 'connected' }
          : int
      )
    )
  }

  const connectedCount = integrations.filter(i => i.status === 'connected').length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-stone-100">Integrações</h2>
          <p className="text-sm text-stone-500">Conecte as ferramentas que seu time já usa</p>
        </div>
        <div className="flex items-center space-x-1.5 bg-stone-900 border border-stone-800 rounded px-3 py-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          <span className="text-xs text-stone-400">{connectedCount} conectadas</span>
        </div>
      </div>

      {Object.entries(CATEGORY_LABELS).map(([category, label]) => {
        const categoryIntegrations = integrations.filter(i => i.category === category)
        
        return (
          <div key={category} className="mb-6">
            <h3 className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-3">{label}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {categoryIntegrations.map((integration) => (
                <div
                  key={integration.id}
                  className={`bg-stone-900 border rounded-lg p-4 transition-all ${
                    integration.status === 'connected'
                      ? 'border-stone-700'
                      : 'border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <span className="text-2xl">{integration.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-stone-200">{integration.name}</h4>
                      <p className="text-xs text-stone-500 mt-0.5">{integration.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-stone-800">
                    <div className="flex items-center space-x-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        integration.status === 'connected' ? 'bg-emerald-500' : 'bg-stone-600'
                      }`} />
                      <span className="text-xs text-stone-500">
                        {integration.status === 'connected' ? 'Conectado' : 'Desconectado'}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleIntegration(integration.id)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                        integration.status === 'connected'
                          ? 'bg-stone-800 text-stone-400 hover:bg-stone-700 border border-stone-700'
                          : 'bg-emerald-700 text-white hover:bg-emerald-600'
                      }`}
                    >
                      {integration.status === 'connected' ? 'Desconectar' : 'Conectar'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="bg-stone-900 border border-stone-800 rounded-lg p-4 mt-6">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-stone-800 rounded flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-medium text-stone-200 mb-0.5">Precisa de outra integração?</h4>
            <p className="text-xs text-stone-500">
              A Óhqtest suporta qualquer ferramenta que use APIs REST ou webhooks.
            </p>
            <button className="mt-2 text-xs text-emerald-500 hover:underline">
              Solicitar integração →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
