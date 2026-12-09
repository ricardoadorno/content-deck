# Decisões arquiteturais

As decisões ficam em sua documentação canônica para preservar contexto e evitar duplicação.

| Decisão | Motivação | Registro |
| --- | --- | --- |
| Um App web e unidades guiadas por autoridade | Compor a experiência inicial e manter regras próximas de suas capacidades. | [Identidades e localidade](../architecture/constitution.md#identidades-e-localidade) |
| Fundação com escopo próprio | Dar ao toolchain uma avaliação independente e preservar o recorte das quatro Changes de produto. | [CHG-005](../../changes/CHG-005-scaffold-tecnico/change.md) |
| DeckJam UI como Package global do workspace | Editar e consumir a mesma árvore de fontes da biblioteca oficial em desenvolvimento e CI. | [Origem e superfície pública](../design/design-system.md#origem-e-superfície-pública) |
| Markdown com papéis distintos de edição, transformação e apresentação | Preservar interoperabilidade e espaço para manipulação estrutural. | [Texto editável](../design/content-processing.md#texto-editável) |
| Persistência local com IndexedDB e Dexie | Atender o primeiro recorte no dispositivo com transações, índices e evolução de schema. | [Unidade de autoridade](../design/persistence.md#unidade-de-autoridade) |
