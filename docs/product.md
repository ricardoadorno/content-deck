# Content Deck — Product

Responsável: Product. Fonte inicial: Content Deck — Product & Engineering Brief, fornecido pelo responsável do projeto; direção inicial proposta, não pesquisa de mercado validada. Este documento registra intenção, não disponibilidade comprovada.

## Visão e problema
Workspace pessoal de investigação, organização, exploração e produção de conteúdo digital, no ecossistema DeckJam (Information & Creative Systems). Reduzir a distância entre encontrar informação interessante e utilizá-la em uma produção concreta: transformar referências, ideias e materiais em repertório recuperável, classificável, relacionável e manipulável.

Uso pessoal inicialmente, independente dos demais produtos DeckJam. O responsável definiu uma aplicação web local-first: a pessoa acessa e navega pelo workspace, com seus dados mantidos localmente entre sessões; não há conta ou sincronização no MVP. SaaS é possibilidade posterior, não compromisso. Laboratório de representação, classificação, recuperação, composição, alternativas e decisões criativas, proveniência e futura colaboração humano-agente.

**Loop:** capturar → organizar → explorar → selecionar → compor → revisar → reutilizar. Atividades independentes e iterativas, sem impor sequência linear.

## Escopo
- **Nano-MVP / Foundation:** shell e navegação, nome do workspace, temas claro/escuro/sistema, densidade confortável/compacta, persistência e restauração de preferências, design system e ambiente de engenharia verificável. O brief relata scaffold existente; funcionamento não confirmado nesta configuração.
- **MVP / Personal Creative Workspace:** primeiro ciclo real de captura, organização, investigação e criação, sem serviços externos ou IA; simplicidade, integridade e utilidade pessoal.

| Capacidade | Intenção inicial |
|---|---|
| Workspace / Settings | Shell, identidade, navegação, aparência, densidade, restauração de preferências |
| Home | Ações rápidas e registros recentes |
| Library | Cadastrar, editar, excluir e consultar referências |
| Classification | Tags, tipos e categorias básicas |
| Search & Filters | Busca textual, ordenação e filtragem |
| Collections | Agrupar referências intencionalmente |
| Lab | Perguntas, notas, referências, alternativas e decisões |
| Studio | Criar, editar e exportar peças textuais a partir do repertório |
| Creative Trace | Recuperar referências e investigações associadas à produção |
| Data Management | Backup, exportação e restauração do acervo local |

Library é a primeira capacidade central. Lab e Studio começam pequenos, demonstrando o uso do repertório na produção. Home e outras capacidades são refinadas à medida que houver necessidade.

## Conceitos informacionais
Settings: preferências; Reference: material cadastrado; Tag: classificação; Collection: agrupamento; Investigation: exploração de questão/objetivo; Alternative: possibilidade; Decision: escolha e justificativa; Artifact: conteúdo produzido pelo usuário. Referência pode ter título, tipo, URL, descrição, texto, tags e datas. Tipos iniciais propostos: link, texto, nota, imagem/vídeo por URL. Não implicam entidades, tabelas ou módulos separados. Fragmentos, relações tipadas, classificação multidimensional e versionamento avançado ficam para evolução.

## Restrições e não objetivos
Sem autenticação/múltiplas organizações, nuvem/sincronização, backend remoto, marketplace/pagamentos, edição audiovisual completa, banco vetorial/grafo avançado, agentes autônomos no produto, redes sociais/publicação automatizada ou apps móveis nativos no MVP. Agentes de engenharia não são funcionalidades do produto. Não há validação comercial demonstrada.

## Roadmap proposto e Changes
A ordem indica prioridades/dependências candidatas, não pipeline nem autorização de execução.

| Incremento | Objetivo | Change(s) |
|---|---|---|
| 00 Foundation | Verificar a base e alinhar interface | [Foundation](changes/00-foundation.md), [UI](changes/01-deckjam-ui.md) |
| 01 Library | Capturar, classificar, recuperar | [Library](changes/02-library.md), [Classificação e busca](changes/03-classification-search.md) |
| 02 Repertoire | Organizar materiais | [Collections](changes/04-collections.md) |
| 03 Investigation | Explorar perguntas, alternativas, decisões | [Lab](changes/05-lab.md) |
| 04 Creation / 05 Provenance | Produzir e recuperar origens | [Studio e proveniência](changes/06-studio-provenance.md) |
| 06 Consolidation | Integridade, recuperação e utilidade | [Backup e restauração](changes/07-data-recovery.md) |

Histórias US-01–20 do brief estão distribuídas nas seções Product das Changes pertinentes, sem criar arquivos separados. A Change de UI é uma sugestão técnica adicional motivada pela escolha explícita de biblioteca. Não considerar itens concluídos sem evidência.

## Critério de conclusão
Capturar, organizar, recuperar referências, utilizá-las em investigações, produzir peça textual, consultar sua origem e preservar o acervo entre sessões e por backup. Build reproduzível, jornadas críticas verificadas, falhas tratadas, observabilidade suficiente e conhecimento coerente com a realidade. Valor inicial: uso em atividades reais de investigação e criação, não quantidade de features.

Após MVP: investigar fragmentação, relações semânticas, classificação avançada, composição multimídia e IA; backend, sincronização, colaboração e monetização dependem de necessidades demonstradas.
