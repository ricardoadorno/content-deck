# Change — Alinhar interface a @deckjam/ui

Identidade: `01-deckjam-ui`  
Origem: seed de configuração, a partir do brief e da decisão explícita sobre UI.  
Situação inicial: proposta para investigação/refinamento; nenhuma execução, aceitação ou disponibilidade demonstrada.

> Este arquivo foi semeado na exportação, não produzido por uma execução real dos três agentes. As seções pertencem aos papéis indicados. Cada responsável revisa suas contribuições, sem sobrescrever as demais. Sugestões de Specs são insumos não ratificados, não delegações ou oráculos aprovados.

## Product — intenção [Product]

Necessidade transversal: manter a interface web coerente com a identidade do Content Deck, acessível e consistente nos temas e densidades. A biblioteca de UI foi escolhida explicitamente pelo responsável; não é uma nova feature nem autorização para redesenhar toda a aplicação.

**Alcance e aceitação de produto:** inicialmente, considerar as superfícies da Foundation, em particular navegação e configurações, em coordenação com essa Change. A pessoa reconhece os controles e seus estados, consegue percorrer e operar essas jornadas por teclado e mantém uma experiência legível e consistente nos temas e densidades oferecidos. A adoção não deve retirar comportamentos necessários dessas jornadas. A escolha da biblioteca, isoladamente, não demonstra esses resultados.

Se uma lacuna ou incompatibilidade exigir mudança relevante de experiência ou de alcance, a alternativa deve ser discutida antes de tratá-la como decisão de produto. Referência: [Product](../product.md).

## Context — refinamento [Context]

**Decisão do responsável:** instalar a biblioteca a partir de `git+https://github.com/ricardoadorno/ui.git#main` e manter `packages/ui` para componentes de UI mais complexos que a biblioteca não cobre. O pacote local compõe a API pública da biblioteca quando útil, sem incorporar regras ou dados de domínio; não é um clone da biblioteca. Adicionar componentes conforme uma necessidade concreta.

**Investigação:** no checkout local da biblioteca, o manifesto declara `@deckjam/ui` 0.1.0, React/React DOM 19 como peers, exportações TSX e CSS fonte e Node `^22.22.0 || >=24`; o README indica Tailwind 4, exportações públicas e Storybook. O checkout local não comprova o conteúdo da `main` remota nem a instalação. O manifesto deste workspace permite Node `>=22.16.0`, intervalo mais amplo que o suportado pela biblioteca. A integração precisa confirmar versões efetivamente resolvidas, compilação TSX/CSS, temas e densidade no consumidor. A referência a `main` pode mudar: o lockfile deve registrar a revisão resolvida e a atualização deve ser deliberada.

Existe a skill global `deckjam-ui`, que orienta a inspecionar exports, exemplos, tokens e compatibilidade; README e Storybook complementam seu uso. Não há evidência de necessidade de outra skill específica agora. Referências: [Design](../design.md), [Architecture](../architecture.md) e resultados de Specs abaixo.

## Specs — realização [Specs]

### Obrigações

**Fatia autorizada — instalação:** registrar a dependência Git solicitada pelo responsável e criar `packages/ui` como pacote local para futura composição de componentes complexos ausentes da biblioteca, sem inventar componentes nem modificar a biblioteca externa. A instalação deve preservar a identidade real do pacote e ser reproduzível pelo lockfile; erro de autenticação ou resolução não constitui instalação. Confirmar o manifesto, a entrada no lockfile e resolução com pnpm; examinar documentação, exports e compatibilidade quando acessíveis. Não comprova integração na aplicação, temas, densidade, interação, teclado ou acessibilidade: essas obrigações permanecem para a realização da interface. Para esta fatia, diagnóstico é o resultado explícito dos comandos; telemetria não se aplica. Não expor credenciais.

**BR/QR-01 — integração:** confirmar na revisão instalada exports públicos, estilos, tokens, peers e suporte efetivo a tema e densidade; integrar os controles necessários às jornadas da Foundation sem retirar comportamento. `packages/ui` compõe apenas lacunas concretas de UI complexa, sem regras de domínio. Reconciliar o Node suportado pelo workspace com o requisito efetivo da biblioteca; a revisão Git resolvida deve constar no lockfile e sua atualização ser deliberada. Se não houver controle ou estilo compatível, registrar a lacuna e encaminhar mudança relevante de experiência a Product/Context.

**VR-01 — instalação e consumidor:** com credenciais disponíveis, instalar e repetir instalação congelada a partir do lockfile, verificando a revisão e resolução reais, sem expor credenciais. Construir e executar o consumidor real, confirmando compilação de TSX/CSS e ausência de erros de resolução. Nas jornadas de navegação e configurações, verificar operação por teclado, foco, nomes acessíveis, estados de controle, legibilidade em temas e densidades e acesso em tela estreita; capturas complementam, mas não substituem interação. Registrar ambiente, comandos, revisão resolvida, resultados e limitações; não inferir acessibilidade completa de uma captura ou da instalação.

**OR-01:** erros de instalação e build devem ser diagnosticáveis pelos resultados locais dos comandos; estados de interação e falha são visíveis na interface conforme Foundation. Não há necessidade de telemetria remota para esta integração.

### Coordenação e continuidade

**UI-S-01 — histórico da instalação inicialmente bloqueada:** base `614906a1b9036b33fb19147a6402dc38566c5402` com alterações pré-existentes em documentos; execução delegada em modo implementação ao Executor. Escrita restrita a manifests, lockfile e configuração técnica necessária; `docs/`, `.agents/` e `AGENTS.md` são somente leitura para o Executor. O workspace não dispõe de isolamento de filesystem imposto pela ferramenta; Specs revisou o diff técnico. A situação atual está registrada em UI-S-02 e nos resultados abaixo.

**UI-S-02 — integração e verificação:** base `e65e6542968b403689d82ce6c03f745b774e9a36` com app, documentos, manifesto e lockfile alterados no workspace antes da delegação. Após instalação informada pelo responsável, o lockfile registra `@deckjam/ui` em ambos importers, revisão `c86fc5e6fee9ca073ad708c8430967e26a1c12bb`. Executor em implementação inspecionará a API instalada e sua integração nas jornadas da Foundation e corrigirá somente lacunas dentro de BR/QR-01; executará VR-01 e relatará evidências e limitações. Escrita delimitada a `apps/content-deck/`, `packages/ui/` e configurações técnicas pertinentes; preservar alterações existentes, sem modificar `docs/`, `.agents/` ou `AGENTS.md`. Sem isolamento de filesystem imposto, Specs revisará o diff. Instalação congelada deve preservar o workspace e a configuração existentes.

**Estado atual:** integração e verificação das jornadas avaliadas realizadas; aceite integral ainda pendente de instalação congelada limpa, bloqueada por autenticação Git não interativa neste processo. A revisão de Specs confirmou os caminhos alterados e a atualização do lockfile; verificação limitada conforme evidências abaixo. Solicitar reconciliação de conhecimento durável a Context (UI-S-03).

### Resultados e evidências

O Executor criou `packages/ui/package.json` com o pacote privado `@content-deck/ui` e a origem Git solicitada para `@deckjam/ui`; revisão do diff técnico confirmou que o lockfile não foi modificado. `pnpm add` encontrou incompatibilidade entre store existente e pnpm 10; a tentativa com `--lockfile-only --ignore-scripts` alcançou Git, mas o acesso SSH falhou por chave pública. Após a informação de que o acesso havia sido configurado, nova consulta Git HTTPS sem prompt falhou por falta de credencial disponível no processo. `pnpm --filter @content-deck/ui list --depth 0` não mostrou dependência instalada. O manifesto é intenção declarada, não prova de instalação; integração, resolução reproduzível e disponibilidade não demonstradas. Próxima ação: disponibilizar autenticação Git no ambiente de execução e repetir a instalação, gerando e verificando lockfile; resolver o store pnpm de modo não destrutivo. Node `v26.14.0`, pnpm `10.6.5`.

Revisão posterior somente leitura em `b9a06f04b13f142702222a00b08bdce50aea2673`: o manifesto conserva a origem Git, mas o importer `packages/ui` no lockfile não a contém; o lockfile também lista um app ausente. A falha de autenticação acima é histórica: acesso atual não foi novamente testado. App e jornadas continuam ausentes, sem nova evidência de instalação ou integração.

Na execução FOUND-S-01 sobre `e65e6542968b403689d82ce6c03f745b774e9a36`, o Executor relatou nova falha de autenticação Git, inclusive tentativa offline que consultou Git. A app Foundation foi construída e verificada usando cópia em cache `c86fc5e6fee9ca073ad708c8430967e26a1c12bb`, sem provar revisão da `main` ou instalação limpa; o lockfile continua desatualizado. Build e jornadas locais reportados em [Foundation](00-foundation.md) fornecem evidência limitada de integração daquela cópia. Instalação congelada e integração reproduzível seguem pendentes.

**UI-S-02 — evidência posterior:** o responsável executou `pnpm i`; Specs confirmou `pnpm list` de `@deckjam/ui` 0.1.0 nos dois importers e resolução Git `c86fc5e6fee9ca073ad708c8430967e26a1c12bb` no lockfile. Manifesto instalado declara React/React DOM `^19.0.0` e Node `^22.22.0 || >=24`, compatíveis com React 19 e Node `v26.14.0` usados; `pnpm` `10.6.5`. A API pública fornece Button e Dialog na entrada principal e Input/Select por subcaminhos. A app usa Button, Input e Dialog, seletores nativos e CSS público da biblioteca; o Executor constatou tokens semânticos, tema claro em `:root`, escuro em `.dark` e foco `:focus-visible`. A densidade é adaptação no consumidor por tokens de controles e espaçamento, sem API própria de densidade identificada na revisão instalada. `packages/ui` permanece sem componentes inventados.

Executor corrigiu transbordamento com nomes longos em tela estreita e relatou `pnpm check` aprovado (typecheck, cinco testes unitários e build) e oito E2E aprovados no Chromium, incluindo jornadas por teclado, foco do diálogo, temas, densidades e viewport de 320 px. Para elementos visíveis de configurações, um teste calculou contraste por luminância sRGB em claro/escuro e ambas densidades, com limiar 4,5:1, e observou indicador de foco por Tab. Não comprova todos os estados, contraste de toda a interface ou acessibilidade completa. Os checks usaram instalação existente e Chromium com bibliotecas temporárias locais. Specs inspecionou implementação e testes e executou `git diff --check`; resultados dos demais comandos foram reportados pelo Executor.

Em cópia limpa, `pnpm install --frozen-lockfile --ignore-scripts` reconheceu o lockfile atualizado, mas falhou ao buscar o repositório Git privado por falta de credencial não interativa. Tentativa offline também falhou por tarball ausente no store. Portanto, instalação congelada limpa e reprodutibilidade ponta a ponta não foram demonstradas, apesar da instalação existente funcional. Próxima ação: executar o frozen em ambiente limpo com acesso ao Git e repetir os checks com essa instalação; não tratar a validação parcial como aceite integral.

## Comunicação [Product · Context · Specs]

**UI-S-03 — Specs → Context:** O app Foundation, a dependência e o lockfile agora existem no workspace; a revisão instalada e as capacidades de UI estão registradas em UI-S-02. Referência: resultados desta Change e [Foundation](00-foundation.md). Impacto: mapa, arquitetura, design e refinamentos Context que ainda descrevem ausência de app ou instalação precisam ser avaliados à luz da evidência atual. Decisão necessária: Context reconciliar suas fontes duráveis e seções sob sua responsabilidade, distinguindo instalação existente de instalação limpa ainda não demonstrada. Aberta.
