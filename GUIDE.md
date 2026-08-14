# Prompt de Geração — Protótipo QualifAI

> Este documento deve ser usado como instrução (prompt) para uma IA de geração de código (Claude Code, Lovable, v0, bolt.new, Replit Agent, Cursor, etc.) construir um **protótipo navegável e funcional** da plataforma QualifAI. Não é a especificação do sistema em produção — é um MVP de demonstração.

## 1. Contexto do produto

QualifAI é uma plataforma de QA as a Service (QaaS) orientada por IA: conecta-se ao repositório do cliente, gera e mantém testes automatizados, executa-os no pipeline de CI/CD, corrige seletores quebrados (self-healing) e faz triagem automática de bugs, abrindo issues prontas no Jira/Linear.

Proposta de valor central: **"Conecte seu repositório, nós cuidamos da cobertura de testes."**

## 2. Objetivo do protótipo

Construir uma demonstração interativa (web app) que mostre o **loop de valor completo** do produto — do onboarding até a issue criada — para uso em pitch a investidores, validação com clientes early-adopters e testes de UX. Não é necessário executar testes reais em navegadores nem integrar de fato com GitHub/Jira.

**Definição de sucesso:** alguém que nunca viu o produto consegue, em menos de 3 minutos navegando no protótipo, entender o fluxo completo e sair convencido do valor.

## 3. Escopo funcional — telas e fluxo

Implemente as telas abaixo, nesta sequência:

1. **Landing/onboarding** — proposta de valor, botão "Conectar repositório".
2. **Conectar repositório** — formulário simulado (nome do repo); não precisa de OAuth real, pode vir pré-preenchido com um repo de exemplo.
3. **Geração de testes com IA** — loading com etapas visíveis ("Lendo PRD...", "Mapeando rotas...", "Gerando casos de teste..."), seguido de lista de casos gerados em formato Gherkin, com opção de aprovar/editar.
4. **Execução da suíte** — grid de testes rodando em paralelo, status passando/falhando em tempo real simulado, incluindo pelo menos um teste que "quebra" por mudança de seletor.
5. **Self-healing** — painel mostrando o diff antes/depois do seletor corrigido pela IA, com explicação em linguagem natural da mudança.
6. **Dashboard de cobertura** — gráficos de cobertura por módulo, flakiness histórico, tempo médio de execução, tendência por PR (dados mockados, porém coerentes).
7. **Triagem automática de bug** — a partir de um teste que falhou, mostrar a IA gerando título, descrição, severidade e passos de reprodução, seguido de um card "Issue criada no Jira" com link fictício.
8. **Notificação** — preview de mensagem de Slack simulada anunciando o resultado da execução.

## 4. O que deve ser IA de verdade vs. simulado

| Funcionalidade | Nesta fase |
|---|---|
| Geração de casos de teste (Gherkin) a partir de uma descrição/PRD | **Real** — chamar a API da Anthropic (Claude) |
| Triagem de bug (título, descrição, severidade, repro steps) | **Real** — chamar a API da Anthropic (Claude) |
| Execução dos testes em navegadores reais | Simulada (resultados fake, progresso animado) |
| Self-healing do seletor | Real (chamada simples de IA comparando dois snapshots de DOM) ou cenário pré-roteirizado, à critério da IA geradora |
| Integração com GitHub/GitLab/Jira/Slack | Simulada (apenas UI, sem OAuth/API real) |
| Multi-tenancy, billing, autenticação de produção | Fora de escopo |

## 5. Fora de escopo nesta fase

- Infraestrutura de execução real (Kubernetes, Playwright/Selenium Grid, autoscaling).
- Fila de eventos (Kafka/SQS), banco multi-tenant, vector DB.
- Integrações reais com GitHub, GitLab, Jira, Linear, Slack.
- Autenticação/autorização de produção, billing, planos pagos.
- Compliance (SOC 2 etc.).

Esses itens já estão documentados no plano de negócio original e podem ser retomados quando o protótipo validar o conceito.

## 6. Stack sugerida

- **Frontend:** React (Next.js) + Tailwind CSS + shadcn/ui — ou um app React autocontido em arquivo único, se a ferramenta preferir.
- **Backend leve:** rotas de API simples (Next.js API routes ou servidor Node/Express mínimo), apenas para as duas chamadas reais de IA.
- **IA:** API da Anthropic (Claude) para geração de testes e triagem de bugs.
- **Dados:** mockados em memória/JSON — sem necessidade de banco de dados real.
- **Deploy:** qualquer ambiente simples (Vercel ou execução local) é suficiente.

## 7. Diretrizes de design

- Estética de dashboard SaaS técnico (referências: Linear, Vercel, Retool) — limpo, denso em informação, tipografia forte, dark mode como padrão.
- Evitar visual genérico de template; priorizar hierarquia visual clara e microinterações (loading sutil, transições de status pass/fail).
- Cores semânticas consistentes para status (verde = passou, vermelho = falhou, amarelo = flaky/self-healed).
- Foco principal em desktop (ferramenta de desenvolvedor), mas responsivo.

## 8. Dados de exemplo (seed)

Popule o protótipo com um cenário fictício plausível, por exemplo:
- Repositório: `acme/checkout-service` (SaaS de e-commerce fictício).
- 15–20 casos de teste cobrindo login, checkout, carrinho, pagamento.
- Histórico de cobertura dos últimos 30 dias (linha ascendente, de ~40% para ~85%).
- 2–3 bugs triados automaticamente com severidades diferentes.

## 9. Critérios de aceite

O protótipo está pronto quando:
- [ ] É possível navegar do onboarding até a issue criada sem travar ou depender de dados reais.
- [ ] A geração de casos de teste e a triagem de bugs usam uma chamada real à API da Anthropic (não são texto fixo).
- [ ] O dashboard exibe gráficos com dados mockados coerentes com a narrativa (cobertura subindo, flakiness caindo).
- [ ] O fluxo de self-healing é visualmente claro (mostra "antes" e "depois").
- [ ] Não há dependência de infraestrutura pesada (K8s, Kafka, banco multi-tenant) para rodar localmente ou em deploy simples.

## 10. Instrução final para a IA geradora

Construa o protótipo priorizando **clareza do fluxo de valor sobre completude técnica**. Onde uma funcionalidade da arquitetura de produção (descrita no plano de negócio original) não for essencial para demonstrar o conceito, simplifique ou mocke — o objetivo é uma demo convincente, não o sistema final. Comente no código, de forma breve, o que é real e o que é simulado, para facilitar a evolução posterior para produção.


