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

**Pistas iniciais (não especificação consolidada):** Candidatos a investigar por Specs: jornada iniciar → configurar → recarregar → restaurar; falhas de persistência, defaults, tema do sistema e isolamento da restauração. Definir oráculos e sinais locais antes de delegar correções. A própria inspeção pode demonstrar que parte da necessidade já está atendida.

Comportamento, qualidade, estado/exceções, verificação/oráculos e observabilidade: aprofundar proporcionalmente antes da delegação correspondente; justificar itens não aplicáveis. Respeitar questões e decisões de Product/Context.

### Coordenação e continuidade

Nenhuma tarefa delegada. Revisão/base, escopo autorizado, dependências, ambiente e progresso ainda não registrados. A mudança pode amadurecer por contribuições independentes.

### Resultados e evidências

Não executado nesta exportação. Implementação no repositório real: desconhecida; verificação, integração e disponibilidade: não demonstradas. Registrar resultados reais, lacunas e conhecimento a reconciliar quando houver execução.

## Comunicação [Product · Context · Specs]

Sem consultas ou respostas reais registradas. Acrescentar apenas questões pertinentes, com autor, destinatário, impacto, referência e resolução, quando surgirem.
