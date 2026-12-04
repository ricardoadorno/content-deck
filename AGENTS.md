# AGENTS — Content Deck

## Contexto e autoridade
- Constituição: [Spec 1.0](docs/spec-1.0.md). Produto: [estado e limites](docs/product.md). Arquitetura: [fronteiras](docs/architecture.md). Evidências: [verificação](docs/verification.md).
- A autoridade humana decide intenção, requisitos e prioridades. O agente pode propor, não aprovar suas próprias propostas. Diferencie Provided, Observed, Inferred, Proposed e Decided.
- Nano MVP: apenas Settings. Não implementar Library, Lab, Studio, Creative Trace, IA, backend ou SaaS sem Change autorizada. Não introduzir módulos vazios nem camadas genéricas.

## Execução
- Leia somente o contexto necessário. Identifique autoridade, escopo, BR/QR/VR/OR aplicáveis e cenários antes de alterar comportamento. Use o menor registro suficiente; `changes/` é opcional para mudanças triviais.
- App coordena entrega e fluxos; módulos possuem regras e dados; packages fornecem mecanismos. Importe contratos públicos; não importe App/feature a partir de Module nem consumidor a partir de UI. Localize dependências técnicas. Não criar abstrações por simetria.
- Preserve trabalho existente, dados e expectativas de testes. Não afirme sucesso sem evidência. Para alterações consequentes, encaminhe ambiguidades de produto e segurança.
- Verifique fluxo completo relevante, efeitos persistidos e sinais; declare o que foi simulado, não executado ou bloqueado. Não registrar conteúdo privado ou segredos em telemetria.
- Ao concluir, reconcilie documentação durável, Change e limitações. Integração e release são fatos distintos.

## Comandos
`pnpm dev`, `pnpm test`, `pnpm typecheck`, `pnpm build`, `pnpm check:boundaries`, `pnpm test:e2e`. Sem registry: comandos Node descritos no README. Não afrouxe verificações para fazê-las passar.

## Skills locais (carregar quando úteis)
- `.agents/skills/product-context/SKILL.md`: intenção, features e autoridade.
- `.agents/skills/change-execution/SKILL.md`: delta, execução e convergência.
- `.agents/skills/module-design/SKILL.md`: fronteiras e contratos.
- `.agents/skills/verification-observability/SKILL.md`: VR/OR, oráculos e sinais.
- `.agents/skills/ui-development/SKILL.md`: App e Human Infrastructure.

## UI compartilhada e contexto de trabalho

A UI canônica está em `../packages/ui`, um repositório Git independente. Abra o workspace multi-root correspondente em `../workspaces/` e leia `../packages/ui/AGENTS.md` antes de modificá-la. Use acesso de escrita explícito ao diretório compartilhado quando o sandbox da ferramenta exigir; o workspace visual não altera permissões. Inspecione o estado Git de ambos os repositórios e registre alterações separadamente. Consulte `../packages/ui/docs/ecosystem-local.md` para o estado atual da integração e limitações.
