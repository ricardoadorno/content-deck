# Change — Foundation — verificar e consolidar o scaffold

Identidade: `00-foundation`  
Origem: seed de configuração, a partir do brief e da decisão explícita sobre UI.  
Situação inicial: proposta para investigação/refinamento; nenhuma execução, aceitação ou disponibilidade demonstrada.

> Este arquivo foi semeado na exportação, não produzido por uma execução real dos três agentes. As seções pertencem aos papéis indicados. Cada responsável revisa suas contribuições, sem sobrescrever as demais. Sugestões de Specs são insumos não ratificados, não delegações ou oráculos aprovados.

## Product — intenção [Product]

US-01–06 e US-20 (falhas). Quero acessar o workspace, navegar, personalizar nome, tema claro/escuro/sistema e densidade confortável/compacta, manter preferências entre sessões e restaurar padrões sem afetar outros dados. Aceitação de produto: aplicação inicia, preferências válidas são aplicadas e recuperadas, restauração confirmada é limitada às preferências e falhas são distinguíveis de sucesso. Home básico com ações rápidas e recentes é candidato a refinamento, não obrigação adicional já aprovada.

Referência: [Product](../product.md). Intenção inicial descritiva; decisões de comportamento pendentes devem ser discutidas e registradas quando afetarem o trabalho.

## Context — refinamento [Context]

**Refinamento inicial proposto, não investigação executada:** O brief relata scaffold de Foundation e Settings, mas build e E2E não foram verificados nesta exportação. Investigar a aplicação real, scripts, navegação, armazenamento de preferências, tema/densidade e relação de `packages/ui` com a biblioteca adotada. Localizar comandos reproduzíveis e testes; registrar gaps. Preservar implementação válida, não reconstruir por padrão. A Change de UI pode colaborar simultaneamente; evitar tarefas com escrita sobreposta.

Referências: [Context](../context.md), [Design](../design.md), [Architecture](../architecture.md). Realidade observada, decisões adicionais e reconciliação: pendentes de investigação/evidência.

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
