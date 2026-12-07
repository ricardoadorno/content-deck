# Change — Library — captura e manutenção de referências

Identidade: `02-library`  
Origem: seed de configuração, a partir do brief e da decisão explícita sobre UI.  
Situação inicial: proposta para investigação/refinamento; nenhuma execução, aceitação ou disponibilidade demonstrada.

> Este arquivo foi semeado na exportação, não produzido por uma execução real dos três agentes. As seções pertencem aos papéis indicados. Cada responsável revisa suas contribuições, sem sobrescrever as demais. Sugestões de Specs são insumos não ratificados, não delegações ou oráculos aprovados.

## Product — intenção [Product]

US-07–08. Quero cadastrar, consultar, editar e excluir referências digitais no workspace web local-first, para recuperar meu repertório entre sessões. Tipos iniciais candidatos: link, texto, nota, imagem ou vídeo por URL. Dados possíveis: título, tipo, URL, descrição, texto, tags e datas. Sem captura automatizada externa no escopo inicial.

**Aceitação de produto:**
- A pessoa consegue cadastrar uma referência válida, encontrá-la na biblioteca, consultar seus dados, alterá-la e excluí-la. Os dados salvos são recuperados ao retornar na mesma instalação local.
- A biblioteca comunica quando está vazia; cada item apresenta informação suficiente para ser reconhecido e consultado. Dados obrigatórios ou inválidos são identificados de forma compreensível antes da conclusão do cadastro ou edição.
- A exclusão solicita confirmação e informa sua consequência; cancelar preserva a referência. A edição e a exclusão preservam a integridade das relações existentes, conforme a política ainda a decidir.
- Falhas de leitura, gravação ou exclusão são comunicadas sem indicar sucesso indevido; a pessoa consegue reconhecer que a operação não foi concluída.

**Refinamento pendente:** definir tipos oferecidos e campos obrigatórios por tipo, inclusive conteúdo ou URL; decidir se é possível mudar o tipo e qual política aplicar a referências com vínculos. A consulta básica e o reconhecimento de itens pertencem a esta Change; tags, busca textual, filtros e ordenação são tratados na [Change 03](03-classification-search.md), sem exigir sua implementação para a jornada básica aqui. Referência: [Product](../product.md).

## Context — refinamento [Context]

**Observado:** não existe implementação de Library ou Settings neste checkout; IndexedDB é uma direção, não um mecanismo verificado. References é uma fronteira candidata para identidade, validação, persistência e operações das referências; a interface apresenta dados e estados sem assumir a autoridade dos registros. Busca e classificação podem consumir contratos acordados sem exigir sua implementação nesta Change.

**Fluxos a realizar:** abrir Library → carregar e apresentar itens, estado vazio ou falha de leitura; iniciar cadastro → validar → salvar → apresentar item somente após sucesso; abrir item → consultar ou editar → validar e salvar; solicitar exclusão → informar efeito → cancelar ou confirmar → remover somente após sucesso. Falha deve preservar a possibilidade de reconhecer e recuperar a operação; as particularidades de rascunho e repetição ainda precisam ser especificadas. Na volta ao mesmo ambiente, carregar dados persistidos, não depender de estado apenas em memória.

**Relações (LIB-P-01):** excluir pode (a) bloquear enquanto houver vínculos, preservando-os mas exigindo desvinculação; (b) remover vínculos de forma explícita, com risco de perda de contexto; (c) preservar cópia/snapshot ou marca de exclusão, exigindo regras de ciclo de vida e consulta. Alterar a referência pode refletir em todas as associações por identidade ou exigir registro histórico para preservar o conteúdo anterior. A escolha afeta experiência, integridade e futuras migrações; nenhuma política está decidida. Tipos, campos e mudança de tipo dependem de Product; armazenamento e atomicidade dependem da política adotada e de Specs.

**Proposta orientada pela referência Notion:** usar vínculos por identidade que mostrem a referência atual, sem snapshot automático; mover referências excluídas para lixeira recuperável, preservando seus vínculos enquanto recuperáveis e identificando seu estado nas consultas. A política de exclusão definitiva, retenção e vínculos irrecuperáveis permanece a decidir. Isso amplia a experiência de exclusão e exige reconciliação de Product e especificação antes da implementação; ver [Fluxos](../flows.md).

Referências: [Architecture](../architecture.md), [Foundation](00-foundation.md) e [Classificação e busca](03-classification-search.md).

## Specs — realização [Specs]

### Obrigações

**Pistas iniciais (não especificação consolidada):** Candidatos: cadastrar → recarregar → consultar → editar → excluir; entradas inválidas, falha de escrita e integridade de relações. Não assumir política de exclusão nem schema. Definir evidência de persistência e diagnóstico local proporcional.

Comportamento, qualidade, estado/exceções, verificação/oráculos e observabilidade: aprofundar proporcionalmente antes da delegação correspondente; justificar itens não aplicáveis. Respeitar questões e decisões de Product/Context.

### Coordenação e continuidade

Nenhuma tarefa delegada. Revisão/base, escopo autorizado, dependências, ambiente e progresso ainda não registrados. A mudança pode amadurecer por contribuições independentes.

### Resultados e evidências

Não executado nesta exportação. Implementação no repositório real: desconhecida; verificação, integração e disponibilidade: não demonstradas. Registrar resultados reais, lacunas e conhecimento a reconciliar quando houver execução.

## Comunicação [Product · Context · Specs]

**LIB-P-01 — Product → Context:** Ao refinar Library, quais efeitos e alternativas para excluir ou alterar uma referência com vínculos devem ser considerados? Referência: Product, aceitação e refinamento pendente. Impacto: preservação das relações e experiência de exclusão/edição. Decisão necessária: política de produto após conhecer os efeitos; não pressupor cascata, bloqueio ou preservação de cópia. Aberta.

**LIB-P-01 — resposta de Context → Product:** alternativas e consequências descritas na seção Context; Product precisa escolher a política de experiência e preservação antes de Specs especificar operações dependentes. Resposta fornecida; consulta ainda não reconciliada em Product.

**LIB-P-01 — complemento de Context → Product:** a pedido do responsável, propõe-se usar a experiência do Notion como referência: lixeira recuperável com vínculos preservados e referência atual por identidade, conforme seção Context. Impacto: exclusão e proveniência. Decisão necessária: Product reconciliar o alcance e as pendências de exclusão definitiva; Specs avaliar contratos e integridade. Consulta permanece aberta até reconciliação.
