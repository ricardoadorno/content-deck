# Product Model

## Intenção fornecida
Novo scaffold Content Deck com nano-MVP de configurações básicas; visão de longo prazo: representar, explorar, classificar, manipular e compor conteúdos por humanos e agentes. A intenção não implica demanda validada nem compromisso de lançamento.

## Feature: Settings
Implementação candidata: nome do workspace (1–60 caracteres após trim), tema sistema/claro/escuro, densidade confortável/compacta, salvar, descartar rascunho e restaurar padrões mediante confirmação. Aplicar preferências após persistência concluída; recuperar em recarga na mesma origem. Falhas não devem ser apresentadas como sucesso. Requisitos, decisões e lacunas: [Change](../changes/nano-settings.md).

Essas preferências e seus limites são escolhas de design propostas pelo scaffold, não requisitos de negócio aprovados individualmente. Estado: código gerado; evidência parcial documentada; aceitação, integração Git e release não confirmadas.

## Prospectivo (não implementado)
- Library: repertório, captura, fragmentação, classificação e relações.
- Lab: investigação, alternativas e decisões.
- Studio: composição e transformação de artefatos.
- Creative Trace: consulta de proveniência; módulo independente somente se autoridade própria justificar.
- Data Management: backup/restauração do acervo, migração; não confundir com reset de Settings.
- Operações assistidas por agentes: contratos controlados, sem runtime antecipado.

## Limitações
Única App, única origem, persistência local. Sem sincronização, conta, conteúdos, backup, isolamento de múltiplos workspaces ou comercialização. Edição concorrente entre abas não coordenada (última gravação prevalece); não há recuperação automática de registro inválido. Nenhuma alegação de prontidão de produção.
