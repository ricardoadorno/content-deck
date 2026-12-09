# Engenharia do Content Deck

O Content Deck é uma aplicação web para escrever e revisar conteúdos no Studio e guardar referências na Library. O primeiro recorte prevê acervo e preferências no navegador e troca seletiva por arquivos. As regras de produto estão nos [requisitos](../changes/refinement/requirements/REQ-001-primeiro-recorte-content-deck.md) e nas Changes correspondentes.

A [CHG-005](../changes/CHG-005-scaffold-tecnico/change.md) materializa neste checkout o monorepo, a SPA técnica e os comandos de verificação. A biblioteca oficial foi incorporada em `packages/@deckjam/ui` e passa a ser a fonte de código da dependência para o App. As evidências da integração ficam na Change. Studio, Library e os fluxos de dados permanecem descritos como desenho.

| Assunto | Documentação |
| --- | --- |
| Responsabilidades e dependências | [Constituição](architecture/constitution.md), [Visão geral](architecture/overview.md), [Topologia](architecture/topology.md) |
| Desenvolvimento e integração contínua | [Stack](design/stack.md), [Contrato da toolchain](contracts/toolchain.md), [Verificação](design/verification.md) |
| Interface | [DeckJam UI](design/design-system.md) |
| Texto e arquivos | [Processamento de conteúdo](design/content-processing.md) |
| Acervo e estado persistente | [Persistência](design/persistence.md) |
| Diagnóstico local | [Observabilidade](design/observability.md) |
| Operação do repositório | [Fluxos](flows/README.md) |
| Vocabulário e decisões | [Glossário](glossary.md), [Decisões arquiteturais](decisions/README.md) |
