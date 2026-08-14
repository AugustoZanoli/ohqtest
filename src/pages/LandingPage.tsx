import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-stone-950">
      {/* Header */}
      <header className="container mx-auto px-6 py-5">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Óhqtest" className="w-9 h-9 rounded-lg" />
            <span className="text-lg font-bold text-stone-100">Óhqtest</span>
          </div>
          <div className="space-x-3">
            <Link
              to="/app"
              className="text-stone-400 hover:text-stone-200 transition-colors text-sm"
            >
              Demo
            </Link>
            <Link
              to="/app"
              className="bg-emerald-700 hover:bg-emerald-600 px-4 py-2 rounded-lg transition-colors text-sm font-medium text-white"
            >
              Começar
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-6">
        <section className="py-16 text-center">
          <div className="inline-flex items-center px-3 py-1.5 bg-stone-900 border border-stone-800 rounded-full text-stone-400 text-xs mb-6">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2" />
            QA as a Service
          </div>
          
          <h1 className="text-5xl font-bold mb-5 leading-tight text-stone-100">
            Conecte seu repositório.
            <br />
            <span className="text-emerald-500">Nós cuidamos da cobertura.</span>
          </h1>
          
          <p className="text-lg text-stone-400 max-w-2xl mx-auto mb-8">
            A Óhqtest gera testes automatizados, executa no seu CI/CD, corrige seletores 
            quebrados e abre issues no Jira — tudo via IA.
          </p>

          <div className="flex justify-center space-x-3">
            <Link
              to="/app"
              className="bg-emerald-700 hover:bg-emerald-600 px-6 py-3 rounded-lg font-medium transition-colors text-white"
            >
              Conectar Repositório
            </Link>
            <Link
              to="/qa/generate"
              className="border border-stone-700 hover:border-stone-600 px-6 py-3 rounded-lg transition-colors text-stone-300"
            >
              Ver Fluxo QA
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-stone-900 border border-stone-800 rounded-lg p-6">
            <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-stone-100 mb-2">Geração com IA</h3>
            <p className="text-sm text-stone-400">
              Descreva seu PRD e a Óhqtest gera casos de teste em Gherkin automaticamente. 
              Aprova, edita ou regenera com um clique.
            </p>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-lg p-6">
            <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-stone-100 mb-2">Self-Healing</h3>
            <p className="text-sm text-stone-400">
              Seletores quebrados? A IA detecta a mudança, corrige automaticamente 
              e mostra o diff antes/depois.
            </p>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-lg p-6">
            <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-stone-100 mb-2">Triagem Automática</h3>
            <p className="text-sm text-stone-400">
              Testes falharam? A IA analisa, gera relatório completo e abre 
              a issue no Jira pronta para o time.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12">
          <h2 className="text-2xl font-bold text-center mb-8 text-stone-100">Como funciona</h2>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
            {[
              { step: '1', title: 'Conecte', desc: 'Aponte para seu repositório' },
              { step: '2', title: 'Gere', desc: 'IA cria os testes' },
              { step: '3', title: 'Execute', desc: 'Testes rodam no CI/CD' },
              { step: '4', title: 'Corrija', desc: 'Self-healing automático' },
              { step: '5', title: 'Notifique', desc: 'Issues no Jira' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-stone-800 border border-stone-700 rounded-full flex items-center justify-center text-lg font-bold text-stone-300 mb-3">
                  {item.step}
                </div>
                <h4 className="font-medium text-sm text-stone-200 mb-0.5">{item.title}</h4>
                <p className="text-xs text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-6 border-t border-stone-800 mt-12">
        <div className="flex justify-between items-center">
          <p className="text-xs text-stone-600">© 2026 Óhqtest</p>
          <div className="space-x-4">
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400">Docs</a>
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
