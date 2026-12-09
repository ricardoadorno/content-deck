# Visão geral

**Estado.** O checkout contém a SPA técnica do scaffold. As fronteiras de produto descritas a seguir passam a existir conforme as Changes que as consomem.

## Fronteiras de execução

O App web inicia React, configura os providers e resolve rotas. A distribuição é estática. O servidor que entrega os arquivos da SPA precisa resolver rotas de histórico com `index.html`, preservando URLs que podem ser abertas ou recarregadas diretamente. O navegador executa a lógica de produto e mantém os dados em sua origem. O agente externo colabora mediante arquivos selecionados pelo usuário.

```mermaid
flowchart LR
    UI["Package @deckjam/ui no workspace"] --> Build["Build do App web"]
    Build --> Browser["Navegador"]
    Browser --> Studio["Studio"]
    Browser --> Library["Library"]
    Studio --> Tags["Identidade de tags compartilhada"]
    Library --> Tags
    Studio --> DB["IndexedDB da origem"]
    Library --> DB
    Studio <--> StudioFiles["Arquivos do Studio"]
    Library <--> LibraryFiles["Arquivos da Library"]
```

O diagrama mostra as relações previstas pelo recorte. O build do Content Deck consome a API pública do Package local. O playground e as stories pertencem à UI, com seus próprios pontos de entrada. [Primeiro recorte](../../changes/refinement/requirements/REQ-001-primeiro-recorte-content-deck.md) · [Validação da CHG-005](../../changes/CHG-005-scaffold-tecnico/change.md#validation)

## Composição em fatias verticais

| Área | Autoridade | Cooperação prevista |
| --- | --- | --- |
| App web | Entrada, navegação, layout global e integração entre capacidades. | Expõe navegação direta para conteúdo quando o Studio estiver disponível. |
| Escrita e revisão | Operações sobre o conteúdo e autorização das transições conforme suas regras. | Fornece dados e operações válidas para listagem e troca de arquivos. |
| Escolha do trabalho | Prioridade, resultados derivados e preferências das listas. | Consome as superfícies do Studio e usa metadados compartilhados. |
| Arquivos do Studio | Prévia, seleção e intercâmbio de conteúdos. | Confirma alterações por operações que preservam as regras de escrita e revisão. |
| Library | Acervo e apresentação de referências de texto e imagem. | Reutiliza a identidade de tags e possui seu próprio fluxo de arquivos. |

A tabela mapeia responsabilidades sem fixar a quantidade de Modules. Quando duas fatias compartilham uma regra, a responsabilidade fica com a unidade que detém seu significado. Por exemplo, a prévia de importação precisa refletir a regra de reabertura do Studio e a confirmação deve aplicá-la ao estado persistido mais recente. O formato dos arquivos e a topologia dos dados serão definidos nas Changes que assumem essas garantias.
