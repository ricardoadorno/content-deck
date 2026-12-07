# Change — Roteamento do workspace e alternância de tema

Identidade: 04-roteamento-tema

## Product — intenção [Product]

O responsável pediu em 7 de dezembro de 2026 a adoção do TanStack Router e um botão de modo escuro no canto superior direito. O ajuste cobre a navegação existente do workspace e o acesso rápido à preferência de tema.

## Context — refinamento [Context]

A [Change 03](03-studio-editor-navegacao.md) separou as tabelas do editor. A interface seleciona a área e a peça em memória. O shell recebe a área ativa, o módulo Studio é dono das peças e Settings mantém a preferência persistida de tema. O aplicativo mantém o Studio montado ao alternar de área para preservar o rascunho da sessão.

O roteador passa a representar a área e a identidade da peça na URL. O shell recebe um espaço para a ação de tema. O aplicativo usa a operação existente de Settings para ajustar a preferência.

## Specs — realização [Specs]

Base `f60fb38` mais a implementação verificada da Change 03 na árvore de trabalho. Adotar TanStack Router com rotas tipadas definidas em código para as quatro rotas. Referências do TanStack para [integração em projeto React existente](https://tanstack.com/router/latest/docs/quick-start) e [bloqueio de navegação](https://tanstack.com/router/latest/docs/guide/navigation-blocking).

**Situação.** Implementada, integrada e verificada na árvore de trabalho.

- **BR1 — navegação.** `/` abre Workspace, `/settings` abre Configurações, `/studio` abre as tabelas e `/studio/$artifactId` abre o editor da peça identificada. Seleção do shell, abertura de peça, retorno ao Studio, recarga e histórico do navegador seguem a rota. Usar o ID existente, inclusive para peças sem título ou com títulos repetidos. Uma rota ou peça inexistente oferece em seu contexto uma ação de retorno. Falha de leitura conserva sua mensagem e nova tentativa.
- **BR2 — proteção da edição.** Preservar salvamento automático, revisão, identidade e sessão da Change 03. Ao mudar de área, manter a edição disponível e permitir retomá-la ao voltar ao Studio. Antes de abandonar uma peça pelo histórico ou navegação interna, aguardar a gravação ou aplicar proteção de descarte da Change 03. Cancelar mantém a rota, o editor e o texto. Recarregar peça confirmada recupera seu estado persistido.
- **BR3 — tema.** Expor um botão acessível no canto superior direito do cabeçalho em todas as rotas. Alternar o tema efetivo entre Claro e Escuro e gravar a escolha explícita pela operação existente de Settings. Quando a preferência inicial estiver em Sistema, a primeira ação seleciona o oposto do tema efetivo. Configurações continua oferecendo Sistema. Estado do botão, HTML e Configurações refletem a mesma preferência. Falha de gravação mantém o valor da sessão e oferece a recuperação já disponível. Falha de leitura bloqueia a escrita.
- **QR1 — foco e escopo.** Preservar foco previsível em navegação por teclado, acesso em tela estreita, semântica do botão e a política de retorno às tabelas. As operações de filtro, classificação, persistência e edição da Change 03 continuam cobertas pela suíte. Dados da peça continuam locais. Endereços diretos requerem que o servidor do aplicativo sirva o ponto de entrada da SPA para suas rotas.
- **VR1 — rotas.** Abrir cada rota diretamente, retornar pelo histórico, reabrir uma peça após recarga e verificar o caso de ID indisponível. Comparar URL, título/conteúdo da peça e área ativa. Exercitar edição pendente e cancelamento no histórico.
- **VR2 — tema.** Acionar o botão por teclado em largura estreita, comparar tema efetivo, estado acessível, preferência salva e seletor de Configurações. Recarregar, restaurar Sistema e simular falha ou leitura inválida.
- **VR3 — integração.** Executar `pnpm check`, Playwright da aplicação e uma abertura direta de rota de peça no preview do build. Os sinais na interface devem distinguir rota inválida, acervo ilegível e operação de preferência com falha.

### Resultados e evidências

- **R-T1.** TanStack Router 1.171.0 governa a URL e o histórico. O editor é retomado ao voltar de outra área e conserva sua instância. Um teste independente em Chromium verificou o histórico de desfazer após trocar de área e que Voltar aguarda uma gravação retida do IndexedDB antes de sair. A instalação com lockfile congelado passou sem alterar a revisão do DeckJam.
- **R-T2.** O shell oferece a ação de tema no lado direito do cabeçalho. O botão acompanha a preferência efetiva, usa o mesmo salvamento de Configurações e participa da ordem natural de Tab. Um teste em Chromium verificou alinhamento em 320, 701 e 1280 px, acionamento por teclado, recarga, recuperação de falha de gravação e proteção de preferências ilegíveis. Log local em `/tmp/content-deck-theme-CxFzpH/probe.log`.
- **R-T3.** `pnpm test:e2e --workers=2 --reporter=line` passou em Chromium com 28 testes, incluindo 6 novos cenários e as 22 regressões. A suite verifica URL por ID, histórico, recarga, acesso direto, distinção entre rota indisponível e falha de leitura, cancelamento de descarte e persistência de tema. Log local em `/tmp/content-deck-change04-t3-final.log`.
- **Conferência de Specs.** `pnpm check` passou com typecheck, 5 testes unitários e build. O preview serviu as quatro rotas diretamente, reabriu a peça em outra aba com o mesmo acervo local e recuperou o tema em Configurações. O build sinalizou bundle JavaScript principal de aproximadamente 631 kB minificado. Evidências de navegador se limitam ao Chromium e à hospedagem local. Specs conferiu os caminhos modificados, pois o despacho não impõe as permissões de escrita declaradas.

## Comunicação [Product · Context · Specs]

- **R1 — autorização.** Pedido direto do responsável em 7 de dezembro de 2026. A verificação deste ajuste usa a [Change 03](03-studio-editor-navegacao.md) como referência de regressão.
- **R1 — encerramento de Specs.** Rotas, proteção da edição e controle do tema verificados localmente. Context reconciliou a descrição do cabeçalho, das rotas e da hospedagem no [Design](../design.md) e na [Architecture](../architecture.md).
