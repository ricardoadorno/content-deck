# Change — Data Management — backup, restauração e confiabilidade

Identidade: `07-data-recovery`  
Origem: seed de configuração, a partir do brief e da decisão explícita sobre UI.  
Situação inicial: proposta para investigação/refinamento; nenhuma execução, aceitação ou disponibilidade demonstrada.

> Este arquivo foi semeado na exportação, não produzido por uma execução real dos três agentes. As seções pertencem aos papéis indicados. Cada responsável revisa suas contribuições, sem sobrescrever as demais. Sugestões de Specs são insumos não ratificados, não delegações ou oráculos aprovados.

## Product — intenção [Product]

US-18–20. Quero exportar backup JSON válido, restaurar acervo e relações abrangidas e compreender falhas sem sobrescrever dados indevidamente. Aceitação: dados e vínculos recuperáveis, falhas explícitas, preservação da integridade. A consolidação do MVP também requer jornadas críticas demonstradas e utilidade pessoal observada, não alegada.

Referência: [Product](../product.md). Intenção inicial descritiva; decisões de comportamento pendentes devem ser discutidas e registradas quando afetarem o trabalho.

## Context — refinamento [Context]

**Refinamento inicial proposto, não investigação executada:** Backup pode começar como fluxo local, sem módulo independente. Refinar abrangência (preferências/acervo), formato e versão, validação, conflito, política de substituição/merge e recuperação; operações destrutivas requerem autoridade explícita. Verificar IndexedDB e contratos dos módulos reais antes de definir transações/migrations. Sem serviços externos nem telemetria remota de conteúdo.

Referências: [Context](../context.md), [Design](../design.md), [Architecture](../architecture.md). Realidade observada, decisões adicionais e reconciliação: pendentes de investigação/evidência.

## Specs — realização [Specs]

### Obrigações

**Pistas iniciais (não especificação consolidada):** Candidatos: exportar → restaurar em ambiente isolado → comparar dados/relações; backup inválido, incompatível, interrompido, falha de escrita e ausência de perda indevida. Não testar restauração destrutiva em dados reais sem autorização. Verificar jornadas integradas do MVP quando disponíveis.

Comportamento, qualidade, estado/exceções, verificação/oráculos e observabilidade: aprofundar proporcionalmente antes da delegação correspondente; justificar itens não aplicáveis. Respeitar questões e decisões de Product/Context.

### Coordenação e continuidade

Nenhuma tarefa delegada. Revisão/base, escopo autorizado, dependências, ambiente e progresso ainda não registrados. A mudança pode amadurecer por contribuições independentes.

### Resultados e evidências

Não executado nesta exportação. Implementação no repositório real: desconhecida; verificação, integração e disponibilidade: não demonstradas. Registrar resultados reais, lacunas e conhecimento a reconciliar quando houver execução.

## Comunicação [Product · Context · Specs]

Sem consultas ou respostas reais registradas. Acrescentar apenas questões pertinentes, com autor, destinatário, impacto, referência e resolução, quando surgirem.
