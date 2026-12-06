# Change — Selectable Tags

Identidade: selectable-tags. Cenário inteiramente simulado; decisões e caminhos ilustrativos, não confirmados em código.

## Product — intenção [Product]

Necessidade: utilizar tags como controles de seleção em filtros e formulários. Permitir seleção única ou múltipla, mostrar a seleção claramente e preservar o comportamento de tags não interativas. Aceitação: selecionar e desmarcar opções inclusive por teclado; seleção vazia permitida nos dois modos (decisão assumida em Q1). Seleção obrigatória fora do escopo.

## Context — refinamento [Context]

No cenário, React e Tag apresentacional já existem ([arquitetura](../architecture.md), [design](../design.md)). Proposta: composição interativa separada no design system, preservando Tag e seus consumidores. O consumidor possui autoridade sobre a seleção. O package notifica alterações semânticas, sem SDK de analytics (Q2). Confirmar contratos reais, paths e convenções antes de execução. Q3 continua aberta quanto ao tratamento de valores controlados inválidos.

Reconciliação: pendente de resultado efetivo. Documentar a API e o comportamento real após implementação, caso necessário.

## Specs — realização [Specs]

### Obrigações

- Modo único: zero ou uma opção; múltiplo: conjunto sem duplicatas. Ativar opção habilitada adiciona/substitui conforme modo; ativar a selecionada desmarca. Opção disabled não altera seleção nem emite notificação. Representação visual e semântica acessível refletem seleção controlada.
- Preservar Tag existente, contratos e acessibilidade. Confirmar comportamento para entradas inconsistentes (Q3) antes da tarefa dependente. Não formalizar state machine separada sem necessidade.
- Verificação: em consumidor controlado, ativar B com A selecionada resulta em {B} no modo único, {A,B} no múltiplo; desmarcar permite vazio; disabled não muda estado; teclado produz efeitos equivalentes; Tag antiga permanece apresentacional. Conferir notificações e estado visual. Screenshots complementam, não substituem, testes de transição. Oráculo de entradas inválidas pendente de Q3.
- Observabilidade: validar notificação semântica de mudança. Analytics não exigido no package, pois não há finalidade autorizada (Q2). Telemetria de produto poderá ser definida pelo consumidor se necessária.

### Coordenação e continuidade

- T1: confirmar implementação real e contratos; pendente, depende de acesso ao projeto.
- T2: implementar composição interativa e testes; proposta, depende de T1 e resolução das regras pertinentes de Q3. Nenhum agente despachado. Exemplo de mensagem em [delegação](../../delegation.example.md).
- T3: avaliar composição, regressão, acessibilidade e evidência visual; depende de T2. Specs pode solicitar avaliador temporário independente, sem escrita em artefatos ou alteração de oráculos.

### Resultados e evidências

Não executado; nenhuma alteração, teste, screenshot ou telemetria real. Verificação, integração e disponibilidade não confirmadas. Sem evidência a promover. Specs deverá encaminhar resultado e descobertas a Context/Product conforme pertinência.

## Comunicação [Product · Context · Specs]

- **Q1 — Context → Product:** seleção única permite desmarcar a opção ativa? Afeta contrato e experiência.
  - **Product · resposta:** sim, seleção vazia permitida; decisão assumida nesta simulação. Incorporada em Product.
  - **Context · resolução:** refinamento e obrigações de Specs referenciam a regra; questão resolvida no cenário.
- **Q2 — Specs → Context:** instrumentar cliques no package? Afeta dependência e autoridade de analytics.
  - **Context · resposta:** não; preservar notificação semântica e autoridade do consumidor, conforme design assumido. Incorporada em Context.
  - **Specs · resolução:** obrigações de observabilidade atualizadas; questão resolvida no cenário.
- **Q3 — Specs → Context:** como contratos reais tratam duplicatas e mais de um ID no modo único? Afeta comportamento e oráculo. Necessária investigação de código/contratos; se afetar experiência, consultar Product. Aberta; bloqueia as partes dependentes de T2 e aceitação integral, não o levantamento independente.
