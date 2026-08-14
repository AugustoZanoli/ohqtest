// Dados mockados para o protótipo Óhqtest
// Em produção, estes dados viriam do backend/API

export interface TestCase {
  id: string
  name: string
  gherkin: string
  status: 'pending' | 'passed' | 'failed' | 'flaky' | 'healed'
  duration?: number
  module: string
}

export interface BugReport {
  id: string
  title: string
  description: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  steps: string[]
  status: 'open' | 'in-progress' | 'resolved'
  jiraKey?: string
}

export interface CoverageData {
  date: string
  coverage: number
  flakiness: number
  avgDuration: number
}

export const MOCK_REPO = {
  name: 'acme/checkout-service',
  description: 'SaaS de e-commerce -Serviço de Checkout',
  language: 'TypeScript',
  framework: 'Next.js',
  lastSync: '2026-08-14T10:30:00Z'
}

export const MOCK_TEST_CASES: TestCase[] = [
  {
    id: 'TC-001',
    name: 'Login com credenciais válidas',
    gherkin: `Feature: Autenticação de Usuário
  
  Scenario: Login com credenciais válidas
    Given o usuário está na página de login
    When ele insere email "user@example.com" e senha "ValidPass123!"
    And clica no botão "Entrar"
    Then ele deve ser redirecionado para o dashboard
    And deve ver a mensagem "Bem-vindo, João!"`,
    status: 'passed',
    duration: 2.3,
    module: 'Autenticação'
  },
  {
    id: 'TC-002',
    name: 'Login com senha incorreta',
    gherkin: `Feature: Autenticação de Usuário
  
  Scenario: Login com senha incorreta
    Given o usuário está na página de login
    When ele insere email "user@example.com" e senha "WrongPass"
    And clica no botão "Entrar"
    Then deve ver a mensagem de erro "Credenciais inválidas"
    And deve permanecer na página de login`,
    status: 'passed',
    duration: 1.8,
    module: 'Autenticação'
  },
  {
    id: 'TC-003',
    name: 'Adicionar item ao carrinho',
    gherkin: `Feature: Carrinho de Compras
  
  Scenario: Adicionar produto ao carrinho
    Given o usuário está na página do produto "Smartphone XYZ"
    When ele seleciona quantidade "2"
    And clica em "Adicionar ao Carrinho"
    Then o ícone do carrinho deve mostrar "2"
    And o botão deve mudar para "Adicionado ✓"`,
    status: 'passed',
    duration: 3.1,
    module: 'Carrinho'
  },
  {
    id: 'TC-004',
    name: 'Checkout com cartão de crédito',
    gherkin: `Feature: Processo de Checkout
  
  Scenario: Finalizar compra com cartão de crédito
    Given o usuário tem 3 itens no carrinho
    When ele clica em "Finalizar Compra"
    And preenche os dados do cartão "4111111111111111"
    And confirma o pagamento
    Then deve ver a página de confirmação
    And deve receber email de confirmação`,
    status: 'failed',
    duration: 8.5,
    module: 'Checkout'
  },
  {
    id: 'TC-005',
    name: 'Aplicar cupom de desconto',
    gherkin: `Feature: Cupons de Desconto
  
  Scenario: Aplicar cupom válido
    Given o usuário tem itens no carrinho com valor total R$299,90
    When ele insere o cupom "DESCONTO10"
    And clica em "Aplicar"
    Then o valor deve ser atualizado para R$269,91
    And deve ver a mensagem "Cupom aplicado com sucesso"`,
    status: 'healed',
    duration: 2.7,
    module: 'Checkout'
  },
  {
    id: 'TC-006',
    name: 'Remover item do carrinho',
    gherkin: `Feature: Carrinho de Compras
  
  Scenario: Remover item do carrinho
    Given o usuário tem 2 itens no carrinho
    When ele clica no botão "X" ao lado do item "Produto ABC"
    Then o item deve ser removido
    And o total deve ser atualizado`,
    status: 'passed',
    duration: 1.5,
    module: 'Carrinho'
  },
  {
    id: 'TC-007',
    name: 'Fluxo de pagamento com PIX',
    gherkin: `Feature: Pagamento via PIX
  
  Scenario: Pagamento com PIX
    Given o usuário está na página de pagamento
    When ele seleciona "Pagar com PIX"
    Then deve ver o QR Code gerado
    And deve ver o código copia e cola
    And o timer de expiração deve iniciar em 30 minutos`,
    status: 'flaky',
    duration: 4.2,
    module: 'Pagamento'
  },
  {
    id: 'TC-008',
    name: 'Validação de estoque insuficiente',
    gherkin: `Feature: Validação de Estoque
  
  Scenario: Tentar comprar mais que o estoque disponível
    Given o produto "Notebook ABC" tem apenas 2 unidades em estoque
    When o usuário tenta adicionar 5 unidades ao carrinho
    Then deve ver a mensagem "Estoque insuficiente"
    And a quantidade deve ser ajustada para 2`,
    status: 'passed',
    duration: 2.0,
    module: 'Carrinho'
  },
  {
    id: 'TC-009',
    name: 'Recuperação de senha',
    gherkin: `Feature: Recuperação de Senha
  
  Scenario: Solicitar redefinição de senha
    Given o usuário está na página de login
    When ele clica em "Esqueci minha senha"
    And insere o email "user@example.com"
    And clica em "Enviar link"
    Then deve ver a mensagem "Email enviado com sucesso"
    And deve receber email com link de redefinição`,
    status: 'passed',
    duration: 3.5,
    module: 'Autenticação'
  },
  {
    id: 'TC-010',
    name: 'Edição de perfil do usuário',
    gherkin: `Feature: Perfil do Usuário
  
  Scenario: Atualizar informações do perfil
    Given o usuário está na página de perfil
    When ele altera o nome para "João Silva Santos"
    And clica em "Salvar Alterações"
    Then deve ver a mensagem "Perfil atualizado com sucesso"
    And o nome deve ser atualizado no header`,
    status: 'passed',
    duration: 2.8,
    module: 'Perfil'
  },
  {
    id: 'TC-011',
    name: 'Busca de produtos',
    gherkin: `Feature: Busca de Produtos
  
  Scenario: Buscar produto por nome
    Given o usuário está na página inicial
    When ele digita "smartphone" na barra de busca
    And pressiona Enter
    Then deve ver uma lista de produtos relacionados
    And cada produto deve mostrar nome, preço e imagem`,
    status: 'passed',
    duration: 1.9,
    module: 'Busca'
  },
  {
    id: 'TC-012',
    name: 'Filtro por categoria',
    gherkin: `Feature: Filtros de Produtos
  
  Scenario: Filtrar produtos por categoria
    Given o usuário está na página de produtos
    When ele seleciona a categoria "Eletrônicos"
    Then deve ver apenas produtos dessa categoria
    And o filtro deve estar destacado como ativo`,
    status: 'passed',
    duration: 2.1,
    module: 'Busca'
  },
  {
    id: 'TC-013',
    name: 'Checkout com endereço novo',
    gherkin: `Feature: Endereço de Entrega
  
  Scenario: Adicionar novo endereço durante checkout
    Given o usuário está na etapa de endereço do checkout
    When ele clica em "Adicionar novo endereço"
    And preenche CEP "01310-100"
    And preenche número "123"
    And clica em "Salvar"
    Then o endereço deve ser selecionado automaticamente
    And deve ver o prazo de entrega estimado`,
    status: 'failed',
    duration: 6.3,
    module: 'Checkout'
  },
  {
    id: 'TC-014',
    name: 'Visualização de pedidos anteriores',
    gherkin: `Feature: Histórico de Pedidos
  
  Scenario: Visualizar lista de pedidos
    Given o usuário está autenticado
    When ele acessa "Meus Pedidos"
    Then deve ver uma lista com seus pedidos
    And cada pedido deve mostrar status, data e valor total`,
    status: 'passed',
    duration: 2.4,
    module: 'Pedidos'
  },
  {
    id: 'TC-015',
    name: 'Rate limiting no login',
    gherkin: `Feature: Segurança - Rate Limiting
  
  Scenario: Bloqueio após múltiplas tentativas falhas
    Given o usuário falhou no login 5 vezes consecutivas
    When ele tenta fazer login novamente
    Then deve ver a mensagem "Conta temporariamente bloqueada"
    And deve ver o tempo restante para desbloqueio`,
    status: 'passed',
    duration: 3.0,
    module: 'Autenticação'
  },
  {
    id: 'TC-016',
    name: 'Responsividade do carrinho mobile',
    gherkin: `Feature: Carrinho Mobile
  
  Scenario: Carrinho em dispositivo móvel
    Given o usuário acessa o site em um iPhone 14
    When ele adiciona um item ao carrinho
    And abre o drawer do carrinho
    Then deve ver os itens em layout responsivo
    And o botão de checkout deve ser acessível`,
    status: 'passed',
    duration: 4.5,
    module: 'Responsividade'
  },
  {
    id: 'TC-017',
    name: 'Webhook de pagamento confirmado',
    gherkin: `Feature: Webhook de Pagamento
  
  Scenario: Receber confirmação de pagamento
    Given o sistema recebe um webhook do gateway de pagamento
    When o status é "approved"
    Then o pedido deve ser atualizado para "pago"
    And o estoque deve ser decrementado
    And email de confirmação deve ser enviado`,
    status: 'passed',
    duration: 1.2,
    module: 'Integrações'
  }
]

export const MOCK_COVERAGE_DATA: CoverageData[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  const baseCoverage = 40 + (i * 1.5) + Math.random() * 5
  const baseFlakiness = 15 - (i * 0.3) + Math.random() * 3
  
  return {
    date: date.toISOString().split('T')[0],
    coverage: Math.min(95, Math.max(35, baseCoverage)),
    flakiness: Math.max(2, baseFlakiness),
    avgDuration: 2.5 + Math.random() * 2
  }
})

export const MOCK_BUG_REPORTS: BugReport[] = [
  {
    id: 'BUG-001',
    title: 'Checkout falha ao processar cartão com espaços no número',
    description: 'O campo de número do cartão não aceita espaços entre os dígitos (ex: 4111 1111 1111 1111), causando erro de validação. Usuários copiam números de cartão formatados de outros sites e precisam remover manualmente os espaços.',
    severity: 'high',
    steps: [
      'Adicionar itens ao carrinho',
      'Ir para checkout',
      'Selecionar pagamento com cartão de crédito',
      'Inserir número com espaços: "4111 1111 1111 1111"',
      'Tentar prosseguir'
    ],
    status: 'open',
    jiraKey: 'ACME-1234'
  },
  {
    id: 'BUG-002',
    title: 'QR Code PIX não atualiza após expiração',
    description: 'Quando o QR Code do PIX expira após 30 minutos, a interface não atualiza automaticamente. O usuário precisa recarregar a página para gerar um novo QR Code.',
    severity: 'medium',
    steps: [
      'Iniciar checkout com PIX',
      'Aguardar 30 minutos sem pagar',
      'Observar que o QR Code permanece visível',
      'Escanear o QR Code expirado',
      'Pagamento falha sem mensagem clara'
    ],
    status: 'in-progress',
    jiraKey: 'ACME-1235'
  },
  {
    id: 'BUG-003',
    title: 'Cálculo de frete incorreto para CEPs da região Norte',
    description: 'O sistema está aplicando tabela de frete da região Sudeste para CEPs da região Norte (69xxx), resultando em valores subestimados. Isso causa prejuízo operacional em envios para Manaus e Belém.',
    severity: 'critical',
    steps: [
      'Adicionar produto ao carrinho',
      'Ir para checkout',
      'Inserir CEP "69000-000" (Manaus)',
      'Ver valor do frete apresentado',
      'Comparar com tabela dos Correios'
    ],
    status: 'open',
    jiraKey: 'ACME-1236'
  }
]

export const MOCK_MODULES = [
  { name: 'Autenticação', coverage: 92, tests: 4, passed: 4, failed: 0 },
  { name: 'Carrinho', coverage: 88, tests: 3, passed: 2, failed: 0 },
  { name: 'Checkout', coverage: 75, tests: 4, passed: 1, failed: 2 },
  { name: 'Pagamento', coverage: 82, tests: 2, passed: 1, failed: 0 },
  { name: 'Busca', coverage: 90, tests: 2, passed: 2, failed: 0 },
  { name: 'Perfil', coverage: 85, tests: 1, passed: 1, failed: 0 },
  { name: 'Pedidos', coverage: 78, tests: 1, passed: 1, failed: 0 },
  { name: 'Integrações', coverage: 95, tests: 1, passed: 1, failed: 0 },
  { name: 'Responsividade', coverage: 70, tests: 1, passed: 1, failed: 0 }
]
