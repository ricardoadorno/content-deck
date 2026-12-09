# Fluxos técnicos do primeiro recorte

Desenho para implementação, com as garantias no [contrato do acervo](../contracts/acervo-local.md) e nos [contratos de intercâmbio](../contracts/intercambio-local.md).

## Escrita local e transições

1. A criação abre a URL do item somente após gravar o rascunho. A sessão do editor mantém em memória o último texto confirmado, a revisão persistida conhecida e a edição mais recente com sequência local crescente. Navegar entre itens encerra a associação de respostas à sessão anterior.
2. Coalescer edições consecutivas e serializar uma gravação por item na sessão. Cada gravação carrega a revisão esperada e o delta em relação à última versão confirmada. Se a pessoa editar enquanto a escrita estiver em andamento, preservar a versão mais recente e recalcular seu delta depois do commit. O badge fica pendente desde a edição ou durante uma repetição. A confirmação de uma sequência anterior nunca sinaliza sucesso para uma posterior. Só indicar salvamento quando toda alteração corrente estiver persistida.
3. Repetir apenas um abortamento transitório reconhecido, com até duas novas tentativas após 150 ms e 500 ms. A cada tentativa manter a verificação da revisão persistida e usar a edição mais recente permitida. Cota, indisponibilidade persistente, versão desatualizada, bloqueio de estado e erro inesperado encerram a repetição automática. Preservar a edição em memória, sinalizar erro no badge e registrar localmente operação e categoria. Uma ação posterior de gravação pode recuperar falha de armazenamento quando o impedimento cessar.
4. Se outra aba alterar a linha, o editor sem pendências pode adotar a leitura atual. Com texto pendente, preservar esse texto, mostrar o conflito usando a sinalização existente e impedir rebase ou sobrescrita automática. Mudanças locais de associação devem coordenar a revisão com o editor, de modo que uma operação sua já confirmada não provoque conflito contra a própria sessão. Divergências de escrita entre abas retornam da operação com a revisão atual.
5. O link Voltar e a escolha de data solicitam a gravação imediata da edição pendente, aguardam a confirmação e só então navegam ou executam a transição. Evitar novas alterações de escrita enquanto a transição é aplicada. Se o flush falhar, conservar a pessoa e o texto no editor. Cancelar o calendário preserva o estado. Após o commit da transição, aplicar a disponibilidade dos campos conforme o registro retornado. A garantia de recarga cobre o texto confirmado.

As três ações usam o botão como gatilho de calendário e chamam as operações do acervo. A interface confirma Concluído depois do commit, inclusive quando a publicação tem data futura. A proteção continua no acervo mesmo que controles atrasados ainda estejam montados. [Operações e estados](../contracts/acervo-local.md#operações-de-conteúdo-do-studio)

## Markdown no campo

Compor CodeMirror 6 com a extensão Markdown. Usar a árvore de sintaxe do editor para localizar a formatação e decorações de linha ou de marca e substituição para a apresentação. Em `## Ideia`, estilizar o título e ocultar o marcador de uma linha inativa. Revelá-lo quando a linha for alcançada pelo cursor ou abrangida por seleção. Atualizar as decorações também em mudanças de seleção. A substituição é visual e deixa navegáveis as posições necessárias para editar os símbolos. [Decorações do CodeMirror](https://codemirror.net/examples/decoration/)

Manter a mesma instância do editor e passar a fonte ao autosave. Mudanças de foco, seleção, status do badge ou reaplicação da decoração não entram como edição nem limpam o histórico de desfazer. A prova cobre gesto de teclado, seleção, edição de símbolos, desfazer e reabertura da fonte. A formatação fica no campo e usa tokens públicos da UI. [Processamento de conteúdo](../design/content-processing.md#texto-editável)

## Escolha e navegação

O App fornece a rota do conteúdo. A escolha lê acervo, catálogo e preferências, produz a atribuição completa e compõe as listas. Um link semântico dá acesso por teclado e aponta para a mesma URL que a área clicável da linha. A descrição integral está disponível por foco e ponteiro. Paginar uma tabela muda apenas seu estado de interação. A busca atua na Geral conforme a [derivação definida](../contracts/acervo-local.md#leitura-e-preferências-da-escolha).

## Prévia e confirmação de arquivos

```mermaid
sequenceDiagram
    actor Pessoa
    participant UI as Prévia
    participant Mod as Operação do acervo
    participant DB as IndexedDB
    Pessoa->>UI: Selecionar arquivo
    UI->>UI: Ler, validar e montar prévia
    UI->>Mod: Consultar identidades e revisões locais
    Mod->>DB: Ler acervo
    Pessoa->>UI: Selecionar e resolver
    UI->>Mod: Confirmar escolhas e revisões esperadas
    Mod->>DB: Reler e gravar em transação
    alt Expectativas válidas
        DB-->>Mod: Commit do lote
        Mod-->>UI: Resultado confirmado
    else Conflito ou falha
        DB-->>Mod: Operação abortada
        Mod-->>UI: Revisão atual ou motivo da falha
    end
```

No Studio, a prévia usa a URL do item para abrir outra aba com a versão local. Ao reabrir um Concluído, a leitura atualiza a prévia. A substituição requer escolha válida sobre a versão atual. Em ambos os acervos, exportar parte da leitura completa, recebe a seleção e serializa uma leitura consistente, sem depender da página renderizada. [Protocolo de confirmação](../contracts/intercambio-local.md#confirmação-e-concorrência)

## Entrada e mural da Library

Texto digitado e imagem escolhida do dispositivo entram na mesma operação de criação de referência, com título opcional e vínculos por ID. A UI informa motivo de imagem rejeitada antes de persistir. O mural usa leituras do acervo e catálogo vivo, e mantém ordem de leitura e foco coerentes com os cartões. A visualização de imagem usa o Blob persistido e funciona após recarga. A troca reutiliza a mesma validação de mídia e distingue sucesso de commit e erro de armazenamento. [Acervo da Library](../contracts/acervo-local.md#referências-da-library) · [Formato da Library](../contracts/intercambio-local.md#arquivo-library-versão-1)
