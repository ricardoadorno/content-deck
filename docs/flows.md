# Fluxos — Content Deck

Responsável: Context. Este documento descreve a direção de interação entre áreas e autoridades, não funcionalidades disponíveis nem autorização para executar o roadmap. A intenção de produto está em [Product](product.md), as fronteiras em [Architecture](architecture.md) e os comportamentos aceitos nas seções Product das Changes. O checkout contém shell, Configurações e uma fatia de Studio; a inspeção estática não comprova suas jornadas em execução.

## Mapa das capacidades

```mermaid
flowchart LR
  Home[Home] --> Library[Library: repertório]
  Home --> Lab[Lab: investigação]
  Home --> Studio[Studio: composição]
  Library -. seleção .-> Lab
  Library -. seleção .-> Studio
  Lab -. decisões e contexto .-> Studio
  Studio -. consulta de origens .-> Trace[Creative Trace]
  Settings[Settings] -. preferências .-> Home
  Settings -. preferências .-> Library
  Settings -. preferências .-> Lab
  Settings -. preferências .-> Studio
  Data[Data Management] -. portabilidade .-> Library
  Data -. portabilidade .-> Lab
  Data -. portabilidade .-> Studio
```

As setas indicam relações de uso possíveis, não dependências de código nem um fluxo obrigatório. O shell apresenta Workspace, Configurações e Studio; o diagrama também inclui capacidades futuras cuja presença no desenho não comprova implementação. Capacidade de navegar ou compor informações não transfere autoridade de mutação entre módulos.

## Foundation: entrar e ajustar o workspace

**Resultado desejado:** abrir diretamente o workspace disponível e aplicar preferências locais. Escopo e aceitação: [Foundation](changes/00-foundation.md).

1. A aplicação inicia e solicita as preferências à autoridade de Settings. Se não houver dados, usa padrões; erro de leitura deve ser distinguível de primeira utilização.
2. O shell apresenta navegação para áreas disponíveis e aplica nome, tema e densidade. Em modo sistema, o tema efetivo acompanha a preferência do dispositivo durante o uso.
3. Em configurações, a pessoa altera uma preferência; a operação valida e tenta persistir. Sucesso e falha são apresentados de forma distinta. Proposta em caso de falha: manter o valor na sessão, informar que não foi salvo e permitir nova tentativa; ao recarregar, recuperar o último valor salvo. Specs deve consolidar os detalhes, inclusive falhas durante a restauração.
4. Para restaurar padrões, a pessoa consulta o alcance e confirma ou cancela. Cancelar preserva as preferências; confirmar não altera o acervo. Uma falha não deve ser reportada como restauração concluída.
5. Em nova sessão, o aplicativo tenta recuperar as preferências salvas. O estado apresentado é resultado dessa leitura, não prova genérica de recuperação de todo o acervo.

**Estados a considerar:** inicialização, padrões por ausência de dados, leitura com falha, alteração inválida, gravação em andamento, sucesso, falha e confirmação ou cancelamento da restauração. Oráculos e estratégia de persistência pertencem à especificação da Change.

## Library: capturar e manter referências

**Resultado desejado:** cadastrar uma referência, consultá-la e mantê-la no ambiente local. Escopo e aceite: [Library](changes/02-library.md); busca, filtros e classificação têm refinamento próprio na [Change 03](changes/03-classification-search.md).

1. Ao abrir Library, carregar e apresentar os itens, o estado vazio ou uma falha de leitura.
2. A pessoa inicia cadastro, preenche os dados e recebe validação compreensível. Após gravação confirmada, a referência pode ser consultada; falha não deve aparecer como sucesso.
3. Da consulta, a pessoa pode editar e salvar ou solicitar exclusão. A exclusão informa as consequências e pede confirmação; cancelar preserva os dados.
4. Ao retornar na mesma instalação local, tentar recuperar o acervo salvo e informar falha de leitura quando ocorrer.

Tipos e campos, alteração de tipo e política de exclusão com vínculos continuam pendentes em Product. A relação entre Library, coleções e produções não define, por si, cascata, snapshots ou autoridade de escrita. A preservação de rascunhos e a repetição após falha dependem de especificação.

## Studio: criar, escrever, classificar e retomar

1. Abrir o Studio e criar uma peça. A página de edição abre com título vazio e o Studio tenta gravar a peça em Rascunho.
2. Escrever título e corpo ou classificar a peça. A edição é gravada automaticamente. Quando a gravação falha, o texto fica disponível na sessão. O Studio oferece nova tentativa em falhas transitórias e cópia do texto em conflito.
3. Voltar às tabelas e aplicar filtros por texto, estado e tags. Salvar uma combinação afeta apenas a tabela em uso. Em nova sessão, o Studio recupera as combinações salvas e a última versão confirmada de cada peça.

Escopo e evidências da jornada local na [Change 03](changes/03-studio-editor-navegacao.md).

## Uso do repertório e origem: direção do MVP

A pessoa pode selecionar referências em Library para uma investigação em Lab, registrar perguntas, alternativas e decisões, e usar material selecionado ao compor uma peça textual em Studio. A peça pode ser consultada junto às suas origens por Creative Trace. A investigação não é etapa obrigatória para criar uma peça, e a seleção não implica automaticamente cópia, sincronização ou vínculo permanente.

Como ponto de partida inspirado no Notion, propõe-se que vínculos apontem para a identidade da referência e mostrem seus dados atuais; não há snapshot automático em cada uso. Para exclusão, propõe-se envio à lixeira com possibilidade de restauração e preservação dos vínculos enquanto o item puder ser recuperado. A interface deve indicar quando o item estiver na lixeira. O Notion documenta [lixeira e restauração](https://www.notion.com/help/duplicate-delete-and-restore-content) e [backlinks](https://www.notion.com/help/create-links-and-backlinks); a política aqui descrita é uma proposta para o Content Deck, não uma afirmação de equivalência funcional completa.

As autoridades de referências, investigação, produção e relações devem ser refinadas nas Changes próprias. Exclusão definitiva, retenção, tratamento de vínculo irrecuperável, histórico e resultados parciais dependem de decisão de produto e especificação; não há esquema ou API aprovado. Creative Trace é experiência de consulta de origem, distinta de logs operacionais e registros das Changes.

## Portabilidade: direção do MVP

Data Management deve permitir preservar e recuperar o acervo por backup e restauração, conforme [Change 07](changes/07-data-recovery.md). Uma restauração precisará explicar seu alcance, validar o conteúdo antes de qualquer substituição e tornar falhas e eventuais efeitos parciais reconhecíveis. Formato, compatibilidade, conflitos, atomicidade e política de substituição ainda dependem de especificação e decisões pertinentes; nenhum mecanismo de backup está demonstrado.
