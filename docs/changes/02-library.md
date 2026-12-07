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

**BR-01 — leitura e manutenção:** carregar registros persistidos e distinguir carregamento, lista, vazio e falha de leitura; uma falha não é apresentada como biblioteca vazia. Permitir criar, consultar e editar; validar conforme os campos efetivamente decididos e indicar rejeições junto aos dados pertinentes. Criar ou editar só é anunciado como salvo após confirmação durável; após recarga, recuperar a última versão salva no mesmo ambiente. Busca, filtros, ordenação e tags não são pré-requisitos desta jornada.

**BR-02 — falha e recuperação:** preservar os dados digitados em sessão se salvar falhar e permitir nova tentativa; uma falha de edição não substitui o último conteúdo salvo. Exclusão exige confirmação com consequências e cancelamento sem efeito. Uma falha não remove o item da visão de registros salvos nem comunica sucesso. Em operações sobrepostas ou repetidas, preservar identidade e integridade e não produzir duplicação indevida nem sobrescrever uma operação mais recente silenciosamente.

**BR-03 — relações:** o responsável confirmou a direção de lixeira recuperável com vínculos preservados e dados atuais por identidade; também confirmou exclusão definitiva, mas seus efeitos sobre vínculos e retenção ainda precisam de definição. A reconciliação por Product e o contrato entre autoridades são necessários antes de implementar exclusão e relações; não presumir cascata ou atomicidade entre módulos. Tipos, campos e edição de tipo também dependem de reconciliação; o responsável indicou que um ID único basta para salvar um rascunho (LIB-S-01).

**QR-01:** dados e operações pertencem à autoridade de referências, com persistência local e sem captura externa automatizada. Não enviar conteúdo privado para serviços externos ou logs por padrão. Interface deve permitir reconhecimento e consulta, teclado, foco e estados distinguíveis conforme [Design](../design.md). Schema, armazenamento e sincronização entre autoridades não estão decididos.

**VR-01 — jornadas e oráculos:** com armazenamento real inicialmente vazio, criar uma referência conforme decisões reconciliadas, recarregar, consultar, editar, recarregar e conferir identidade e dados persistidos; testar cancelamento e exclusão conforme política definida, incluindo vínculos e restauração quando aplicáveis. Injetar falhas de leitura, criação, edição e exclusão: verificar que erro não parece vazio ou sucesso, que rascunho permanece disponível e que a última versão durável permanece íntegra após recarga. Exercitar repetição e operações sobrepostas; verificar que dados relacionados permanecem íntegros segundo política decidida. Cobrir validação, teclado, foco e estado vazio. Registrar fronteira real ou simulada e limitações; um mock de armazenamento não comprova persistência entre sessões.

**OR-01:** informar resultado, erro e possibilidade de recuperação na própria interface; diagnóstico local pode identificar operação e resultado sem conteúdo de referência, URL ou credenciais. Telemetria remota não é necessária.

### Coordenação e continuidade

Base inspecionada em `b9a06f04b13f142702222a00b08bdce50aea2673`: não há aplicação, Library ou testes versionados; IndexedDB é direção, não implementação verificada. Foundation e integração visual fornecem base para a jornada; não é necessário implementar busca/classificação. Nenhuma implementação delegada. Antes de delegar comportamento dependente, reconciliar LIB-S-01 e LIB-P-01, definir contrato de integridade e falhas entre autoridades, delimitar escrita e estabelecer oráculos para política final. Trabalho independente pode avançar sem antecipar essas decisões.

### Resultados e evidências

Inspeção somente leitura confirmou a ausência de Library e testes na base indicada. Persistência, jornadas, integridade de relações e disponibilidade não demonstradas; nenhum teste de produto foi executado nesta revisão.

## Comunicação [Product · Context · Specs]

**LIB-P-01 — Product → Context:** Ao refinar Library, quais efeitos e alternativas para excluir ou alterar uma referência com vínculos devem ser considerados? Referência: Product, aceitação e refinamento pendente. Impacto: preservação das relações e experiência de exclusão/edição. Decisão necessária: política de produto após conhecer os efeitos; não pressupor cascata, bloqueio ou preservação de cópia. Aberta.

**LIB-P-01 — resposta de Context → Product:** alternativas e consequências descritas na seção Context; Product precisa escolher a política de experiência e preservação antes de Specs especificar operações dependentes. Resposta fornecida; consulta ainda não reconciliada em Product.

**LIB-P-01 — complemento de Context → Product:** a pedido do responsável, propõe-se usar a experiência do Notion como referência: lixeira recuperável com vínculos preservados e referência atual por identidade, conforme seção Context. Impacto: exclusão e proveniência. Decisão necessária: Product reconciliar o alcance e as pendências de exclusão definitiva; Specs avaliar contratos e integridade. Consulta permanece aberta até reconciliação.

**LIB-S-01 — Specs → Product:** O responsável informou que um ID único é suficiente para salvar um rascunho e confirmou a proposta de lixeira recuperável com vínculos preservados e conteúdo atual por identidade, incluindo exclusão definitiva. Referência: respostas ao refinamento desta Change e LIB-P-01. Impacto: validade e reconhecimento do rascunho, operações de exclusão e contratos de relações. Decisão necessária: reconciliar essas respostas em Product e esclarecer tipos/campos opcionais e mudança de tipo, efeito da exclusão definitiva sobre vínculos e retenção. Consulta aberta; não presume essas escolhas nem substitui a reconciliação de LIB-P-01.
