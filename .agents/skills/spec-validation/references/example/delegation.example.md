# Mensagem ilustrativa — Specs → Executor temporário

**Não enviada.** Demonstra o conteúdo de uma delegação, não um artefato obrigatório. T2 só pode ser despachada depois das dependências pertinentes estarem resolvidas.

- Task ID: T2; modo: implementação; papel: Executor; skill: spec-execution.
- Objetivo: implementar a composição interativa de Selectable Tags e testes correspondentes.
- Referência: [Change, seção Specs](docs/changes/selectable-tags.md#specs--realização-specs), na revisão Git que Specs confirmar antes do despacho. Consultar [Design](docs/design.md) e [Architecture](docs/architecture.md) quando necessário.
- Escopo: componente de seleção e testes associados; caminhos reais e permissão de escrita a definir após T1. Não altere contratos não autorizados.
- Somente leitura: todos os artefatos em `docs/` integralmente, `AGENTS.md`, `.agents/`. Não edite a Change, nem sua própria tarefa nela. Proponha alterações por mensagem a Specs.
- Critérios: cumprir as obrigações e oráculos aplicáveis da revisão indicada; não enfraquecê-los. Interrompa a parte afetada se encontrar divergência material; reporte a questão.
- Retorno: diff/revisão, comandos e resultados reais, evidências brutas em local autorizado, lacunas e sugestões. Specs é responsável por avaliar e atualizar os registros.

Uma nova instância do Executor em modo avaliação receberia a revisão do contrato e a implementação resultante, mais os mecanismos de verificação. Seu acesso a artefatos continua somente leitura; não deve alterar código ou expectativas para obter aprovação. Não há avaliação executada neste exemplo.
