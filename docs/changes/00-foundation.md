# Change — Foundation — verificar e consolidar o scaffold

Identidade: `00-foundation`  
Origem: seed de configuração, a partir do brief e da decisão explícita sobre UI.  
Situação inicial: proposta para investigação/refinamento; nenhuma execução, aceitação ou disponibilidade demonstrada.

> Este arquivo foi semeado na exportação, não produzido por uma execução real dos três agentes. As seções pertencem aos papéis indicados. Cada responsável revisa suas contribuições, sem sobrescrever as demais. Sugestões de Specs são insumos não ratificados, não delegações ou oráculos aprovados.

## Product — intenção [Product]

US-01–06 e US-20 (falhas). A pessoa acessa o aplicativo web local-first e navega diretamente pelo workspace, sem conta. Pode personalizar o nome, o tema claro/escuro/sistema e a densidade confortável/compacta; as preferências devem permanecer entre sessões no ambiente local.

**Aceitação de produto:**
- A aplicação abre e permite navegar entre as áreas disponíveis e acessar as configurações. Áreas ainda indisponíveis não são apresentadas como funcionais.
- A mudança válida de preferência é refletida na interface; ao retornar, a preferência salva é recuperada. O tema sistema acompanha a preferência atual do sistema, inclusive quando ela muda durante o uso.
- A restauração informa seu alcance e pede confirmação; ao confirmar, restaura os padrões de nome, tema e densidade, sem alterar outros dados. Cancelar preserva as preferências.
- Uma falha ao salvar ou restaurar é comunicada de modo distinguível de sucesso, sem afirmar que uma mudança foi persistida quando não foi.

Home com ações rápidas e recentes continua candidata a refinamento, sem obrigação adicional já aprovada. Referência: [Product](../product.md); a natureza web local-first e a navegação direta foram esclarecidas pelo responsável.

## Context — refinamento [Context]

**Observado:** o repositório contém configuração pnpm/Turbo, mas `apps/` está vazio e não há aplicação, módulo Settings ou testes versionados. Os scripts que apontam para `apps/content-deck` não demonstram uma aplicação funcional. Não é possível inferir mecanismo de persistência ou comportamento existente.

**Fluxos a realizar:** ao abrir, carregar preferências locais ou os padrões quando ainda não houver preferências; distinguir ausência de dados de falha de leitura. A navegação apresenta apenas áreas disponíveis. Em configurações, validar alterações, aplicá-las e informar falhas de gravação sem afirmar persistência. A escolha “sistema” resolve o tema pelo sistema e reage a alterações enquanto ativa; guardar a escolha, não apenas a cor resolvida. Restauração pede confirmação, altera somente preferências e preserva-as ao cancelar; a estratégia de estado exibido após falha de gravação precisa ser especificada sem esconder a falha.

Settings é autoridade candidata para nome, tema e densidade; o shell consome preferências, enquanto a biblioteca visual fornece controles e estilos. Detalhes de armazenamento, inicialização e recuperação permanecem a definir com Specs; não há evidência para migrar dados existentes. A Change de UI fornece a integração visual e não comprova, por si, persistência ou navegação.

**Orientação de Context:** layout mínimo inspirado no Notion, conforme [Design](../design.md). Preferências são locais ao navegador e dispositivo; limpar dados do site pode apagá-las. Em falha de gravação, propõe-se manter o valor na sessão, indicar que não foi salvo e oferecer nova tentativa; após recarregar, recuperar o último valor persistido. Specs deve detalhar estados e falha de restauração; a proposta não demonstra comportamento implementado.

Referências: [Design](../design.md), [Architecture](../architecture.md) e [UI](01-deckjam-ui.md).

## Specs — realização [Specs]

### Obrigações

**BR-01 — abertura e preferências:** abrir o workspace sem conta; distinguir ausência de preferências, que usa padrões, de erro de leitura, que deve ser comunicado sem substituir dados existentes. Settings valida e mantém nome, tema e densidade; o shell apresenta os valores em uso.

**Decisão local para execução:** padrões iniciais e de restauração: nome `Content Deck`, tema `sistema`, densidade `confortável`. Nome precisa conter texto após remoção de espaços nas extremidades; gravar o nome assim normalizado. Tema e densidade aceitam somente as opções previstas em Product. Dados persistidos ilegíveis ou inválidos são falha de leitura, não ausência; não substituí-los automaticamente. São escolhas locais para iniciar a realização, revisáveis conforme evidência.

**BR-02 — estado e falhas:** uma alteração válida é aplicada e só é informada como salva após confirmação da gravação. Adota-se a proposta de Context para falha: manter o valor em uso na sessão, sinalizar que não está salvo e permitir tentar novamente; ao recarregar, ler o último valor persistido. Dados inválidos não alteram o valor salvo. O tema sistema persiste como escolha e seu resultado acompanha mudanças do sistema enquanto selecionado.

**BR-03 — restauração:** explicar o alcance, solicitar confirmação e preservar valores ao cancelar. Ao confirmar, restaurar somente nome, tema e densidade. Se a gravação falhar, manter os padrões aplicados apenas na sessão, informar a falha e permitir nova tentativa; após recarga, recuperar o último conjunto persistido. Uma restauração não pode deixar parte das preferências duráveis alterada: o resultado deve ser o conjunto anterior ou o conjunto de padrões. Acervo e demais dados não são modificados.

**QR-01:** navegação apenas para áreas disponíveis; operações por teclado, foco visível, nomes acessíveis, legibilidade nos temas e densidades e acesso em telas estreitas conforme [Design](../design.md). Persistência é local ao navegador/dispositivo; não implica sincronização ou backup. A implementação deve evitar que operações sobrepostas façam uma conclusão antiga substituir uma escolha mais recente; falhas não podem ser anunciadas como sucesso.

**VR-01 — jornadas e oráculos:** em armazenamento inicialmente vazio, abrir, alterar cada preferência válida, recarregar e conferir os valores; alternar tema sistema e simular mudança do sistema em uso. Restaurar com cancelamento e confirmação, recarregar e conferir os padrões e um dado de acervo sentinela intacto. Verificar teclado e foco nas jornadas, temas, densidades e tela estreita. Usar persistência real do navegador para comprovar recuperação; simular falhas controladas para leitura, gravação e restauração e verificar mensagem, valor em sessão, tentativa e valor após recarga. Exercitar alterações sobrepostas e falha de restauração sem gravação parcial. Registrar o que foi simulado e o que foi verificado em navegador real.

**OR-01:** apresentar estados de carregamento, erro de leitura, rejeição, alteração não salva e resultado confirmado de modo distinguível. Diagnóstico local pode identificar a operação e o resultado sem registrar nome do workspace ou conteúdo privado; telemetria remota não é necessária.

### Coordenação e continuidade

Base inspecionada em `b9a06f04b13f142702222a00b08bdce50aea2673`: `apps/` vazio, sem app ou testes versionados; Node `v26.14.0`, pnpm `10.6.5`. Scripts raiz referenciam app e testes ausentes e não demonstram checks funcionais. O lockfile contém entradas históricas que não comprovam os respectivos arquivos. A integração visual depende da [UI](01-deckjam-ui.md); a realização deve coordenar as duas Changes sem tratar instalação como jornada concluída.

**FOUND-S-01 — implementação delegada:** base Git `e65e6542968b403689d82ce6c03f745b774e9a36` com esta decisão e registro Specs não commitados. Escopo: app Foundation e integração UI necessária, com BR/QR/VR/OR acima e verificação proporcional. Executor autorizado a alterar `apps/content-deck/`, `packages/ui/`, manifests/configurações técnicas raiz e lockfile; `docs/`, `.agents/` e `AGENTS.md` somente leitura. Sem isolamento de filesystem imposto pela ferramenta; Specs deve revisar o diff. Resolver acesso à UI somente pelos meios já disponíveis, sem expor credenciais; se bloqueado, relatar e avançar nas partes independentes sem substituir a biblioteca por outra. Retorno deve identificar comandos, evidências, lacunas e paths alterados.

**Estado:** Executor retornou implementação parcial para revisão; Specs inspecionou os caminhos alterados e os testes, pediu e recebeu ajuste de foco do diálogo. Os caminhos técnicos alterados estão dentro da autorização; sem isolamento imposto, esta revisão não garante enforcement. A instalação reproduzível é bloqueio para concluir a integração. Concorrência entre abas e acessibilidade completa não foram demonstradas; verificar cenários restantes de VR-01 antes da aceitação.

### Resultados e evidências

Em diff não commitado sobre a base acima, o Executor criou app, Settings, testes e configuração e alinhou o requisito de Node no manifesto raiz à revisão de UI em cache. Em Node `v26.14.0` e pnpm `10.6.5`, relatou `pnpm check` aprovado (typecheck, cinco testes unitários e build) e `pnpm test:e2e` aprovado (seis jornadas Chromium: persistência real, falhas injetadas, tema de sistema, restauração, navegação estreita e foco de diálogo). Specs verificou `git diff --check` e inspecionou implementação e testes; os resultados de execução são reportados pelo Executor.

Esses checks usaram symlinks locais para dependências em cache e `@deckjam/ui` na revisão `c86fc5e6fee9ca073ad708c8430967e26a1c12bb`, não uma instalação limpa. Para Chromium foram necessárias bibliotecas e fontes temporárias em `apps/content-deck/node_modules/.browser-libs/`, além do navegador em cache; o ambiente não é reproduzível pelo lockfile. Falha de autenticação impediu atualizar o lockfile e verificar a revisão atual da origem. As jornadas verificadas não demonstram instalação congelada, suporte geral de acessibilidade ou operação entre abas. Nenhuma aceitação final ou disponibilidade reproduzível declarada.

**Atualização posterior:** o responsável instalou as dependências e atualizou o lockfile; a execução UI-S-02 verificou a interface instalada, ajustou texto longo e executou oito jornadas no Chromium. A instalação congelada em cópia limpa continuou bloqueada por autenticação não interativa; detalhes e limites na [Change UI](01-deckjam-ui.md). O registro anterior descreve o estado histórico, não o lockfile atual.

## Comunicação [Product · Context · Specs]

Sem consultas ou respostas reais registradas. Acrescentar apenas questões pertinentes, com autor, destinatário, impacto, referência e resolução, quando surgirem.
