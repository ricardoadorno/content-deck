# Architecture — Content Deck

Responsável: Context. Referência inicial: brief de produto e engenharia. Stack e módulos abaixo distinguem direção e implementação observada; inspeção estática isolada não comprova funcionamento.

## Stack de referência
| Tecnologia | Finalidade |
|---|---|
| TypeScript | Linguagem e contratos |
| React | Interface e composição |
| TanStack Router | Rotas tipadas, parâmetros de URL e histórico do aplicativo |
| Vite | Desenvolvimento e build |
| `@deckjam/ui` | Biblioteca visual adotada, com origem Git registrada na [Change 01](changes/01-deckjam-ui.md) |
| CSS / Design Tokens | Estilização e temas, compatíveis com a biblioteca adotada |
| IndexedDB | Persistência local |
| pnpm Workspaces / Turborepo | Monorepo e coordenação de tarefas |
| Node.js / Node Test Runner | Tooling e testes de operações/regras |
| Playwright | Verificação E2E |
| Git / GitHub | Versionamento e organização |
| AGENTS.md / agentes / skills | Operação da engenharia (ver contrato) |

Sem backend, autenticação, banco remoto, infraestrutura distribuída ou provedores de IA no produto inicial. Storybook é possibilidade futura.

O brief indica React 19, Vite 6, TypeScript 5.8, pnpm 10 e Turbo 2 como referência. Os manifests atuais declaram React 19.0.0, Vite 6.1.0, TypeScript 5.8.3, pnpm 10.6.5, Turbo 2.4.4 e Node `^22.22.0 || >=24`. As condições verificadas estão em [Ambiente e restrições executáveis](#ambiente-e-restrições-executáveis).

## Unidades e fronteiras
App: entrega, apresentação, navegação e composição de fluxos. Module: autoridade semântica sobre capacidade, operações, dados, estados e invariantes. Package: recurso composável sob contrato identificável, sem apropriar-se da semântica de consumidores. Dependências públicas direcionadas: App → Module/Package; Module → Module/Package; Package → Package. Evitar ciclos estáticos entre fronteiras independentes; não confundir composição, dependência de código, fluxo em runtime e autoridade. Compartilhar armazenamento não significa compartilhar autoridade de mutação.

O workspace pnpm organiza instalação e execução de tarefas; ele não exige que cada conceito de produto seja um package. A aplicação pode conter módulos internos, com contratos públicos explícitos, sem publicar pacotes. A área `features/` é um local candidato para composição de interface e jornadas; não recebe automaticamente autoridade sobre dados. Uma fronteira independente só se justifica quando houver responsabilidade e contrato identificáveis. Novas abstrações devem responder a uma necessidade concreta.

```mermaid
flowchart LR
  Person[Pessoa] --> App[App web: navegação e composição]
  App --> Settings[Settings: preferências]
  App --> Studio[Studio: peças]
  App -. futuro .-> References[References: repertório]
  App -. futuro .-> Investigations[Investigations: investigação]
  App -. futuro .-> Artifacts[Artifacts: produção]
  App --> LocalUI["@content-deck/ui: WorkspaceShell"]
  App --> DeckUI[Dependência @deckjam/ui]
  LocalUI --> DeckUI
  Settings -->|localStorage| Browser[(Armazenamento do navegador)]
  Studio -->|IndexedDB| Browser
  References -. candidato .-> Browser
  Investigations -. candidato .-> Browser
  Artifacts -. candidato .-> Browser
```

As linhas contínuas representam relações de uso observadas. As linhas tracejadas indicam relações futuras ou candidatas. A propriedade dos dados cabe às autoridades de cada operação. Relações adicionais entre módulos dependem de contratos e precisam preservar a direção das dependências. As duas bibliotecas de UI têm responsabilidade de apresentação.

### Operações, fluxos e contratos

Uma **operação** delimita um comportamento de uma autoridade, suas entradas, resultado e invariantes. Um **fluxo** compõe operações e interação para atingir um resultado; pode atravessar autoridades sem transferir a propriedade dos dados. Exemplos iniciais estão em [Fluxos](flows.md). Contratos públicos devem permitir ao consumidor distinguir sucesso, rejeição por dados inválidos e falha; detalhes de assinatura, erros e sincronismo são definidos na Change correspondente.

Uma tela pode ler dados de várias autoridades para apresentar uma visão composta. Ela não grava diretamente dados de outra autoridade nem usa suas estruturas internas como contrato. Escritas coordenadas que envolvam mais de uma autoridade precisam explicitar consistência, falhas parciais e recuperação; não se presume transação distribuída ou atomicidade entre operações.

## Topologia e estado observado

O workspace contém `apps/content-deck/src/main.tsx`, módulos `settings` e `studio`, `style.css`, testes unitários de preferências e E2E de Foundation e Studio. O app declara o pacote privado `@content-deck/ui` como `workspace:*` e importa `WorkspaceShell` pela entrada pública e seu CSS por `@content-deck/ui/styles.css`. O pacote exporta TSX e CSS fonte e declara React 19 como peer. O app e o pacote local consomem `@deckjam/ui` pela API pública. Nos dois importers, a origem Git declarada aponta a `main` e o lockfile resolve o commit `c86fc5e6fee9ca073ad708c8430967e26a1c12bb`. O app importa os estilos de `@deckjam/ui` e Vite usa `@tailwindcss/vite` 4.3.5. [Change 08](changes/08-fundacao-visual-ui.md).

`WorkspaceShell` cuida da composição, do estado de abertura da navegação e do foco. O app fornece as áreas, controla a área atual e mantém o Studio montado ao alternar de área. O tema efetivo deriva da escolha salva ou em sessão e, em modo sistema, da preferência do dispositivo. O app aplica a classe `dark` e o atributo `data-density` na raiz. Os seletores nativos seguem o `color-scheme` do tema. Settings mantém a autoridade sobre preferências e Studio mantém a autoridade sobre peças, classificação e filtros das tabelas. [Fundação visual](changes/02-fundacao-visual-ui.md) e [Change Studio](changes/03-studio-editor-navegacao.md).

O TanStack Router resolve Workspace em `/`, Configurações em `/settings`, tabelas em `/studio` e editor em `/studio/$artifactId`. A URL identifica a peça e o Studio a resolve no acervo local. A preferência de tema usada pelo botão do cabeçalho vem de Settings, assim como a escolha em Configurações. A hospedagem precisa servir o HTML do aplicativo para requisições diretas a essas rotas. [Change 04](changes/04-roteamento-tema.md).

## Autoridades

Settings e Studio têm módulos observados no app. References e Investigations são autoridades candidatas; Library, Lab, busca, Creative Trace e backup dependem de suas Changes. Áreas de navegação não exigem correspondência um a um com módulos. Não promover módulos ou criar interfaces de armazenamento genéricas sem justificativa. IndexedDB é direção para acervo e aparece na implementação de Studio; detalhes e garantias devem ser consultados na Change pertinente.

## Estado e integridade
Distinguir estado de UI, estado de operação e estado durável; explicitar quem pode escrever dados. Persistência e recuperação precisam preservar referências entre registros. Transações, migrações e versionamento de dados são decisões a refinar na mudança pertinente; não definir schemas especulativos. Falha de escrita não é sucesso, e recuperação não deve sobrescrever dados indevidamente.

| Categoria | Exemplo | Fonte e cuidado |
|---|---|---|
| Apresentação | diálogo aberto, item selecionado, rascunho | Interface; não pressupõe persistência. |
| Operação | carregando, rejeitada, falhou, concluída | Resultado da operação; concluir apenas após seu efeito confirmado. |
| Durável | preferências e referências salvas | Autoridade responsável e armazenamento local; gravação pode falhar. |
| Derivado | tema efetivo em modo sistema, lista filtrada | Calculado a partir de fontes identificadas; evitar duplicar como verdade persistida. |

O armazenamento do navegador tem limites de disponibilidade e pode ser limpo ou ficar inacessível. Ausência de dados não equivale a erro de leitura; recuperação e backup requerem desenho próprio. O sistema não promete sincronização ou recuperação entre dispositivos no MVP. Conteúdo privado não deve aparecer em logs ou ser enviado para serviços externos por padrão.

**Preferências.** Settings mantém nome, escolha de tema e densidade em um registro no `localStorage` do navegador. Em falha de escrita, o app mantém o valor em uso na sessão, sinaliza a falha e oferece nova tentativa. Se a aplicação for recarregada antes de uma gravação bem-sucedida, a leitura recupera o último valor salvo. Uma falha de leitura bloqueia operações de gravação até uma leitura bem-sucedida. A restauração redefine apenas esse registro. Peças persistidas pelo Studio usam IndexedDB. [Foundation](changes/00-foundation.md) e [Change 08](changes/08-fundacao-visual-ui.md#resultados-e-evidências).

**Studio.** A versão 2 do banco IndexedDB existente mantém a store de peças e acrescenta catálogo de classificação e configurações das tabelas. Registros do formato original ganham estado Rascunho e tags vazias na leitura, mantendo texto, ID e revisão. A gravação combina comparação de revisão e escrita na mesma transação. O editor ProseMirror mantém corpo formatado em um documento versionado e o Studio guarda sua projeção em texto para busca. A interface mantém a edição e a última versão confirmada separadas e avisa quando ocorre conflito. [Change 03](changes/03-studio-editor-navegacao.md).

## Padrões transversais de dados

Estes padrões orientam contratos novos e evoluções autorizadas; não afirmam que o código atual já os implementa nem exigem migrar dados por si só. Cada Change define significado de negócio, compatibilidade e evidências específicas.

### Datas e horários

- Distinguir **data civil**, que identifica um dia no calendário sem horário ou fuso, de **instante**, que identifica um ponto na linha do tempo. O significado de cada campo pertence ao seu domínio; não converter uma data civil para meia-noite em algum fuso como representação do dia.
- Manipular, validar, comparar e calcular datas com **Temporal e polyfill compatível**. `Temporal.PlainDate` representa datas civis ISO; `Temporal.Instant`, instantes. [`@js-temporal/polyfill`](https://github.com/js-temporal/temporal-polyfill) é candidato, sujeito à avaliação de versão, licença, compatibilidade com navegadores e impacto no bundle por Specs. Não presumir suporte nativo universal nem dependência instalada.
- Em contratos de troca novos, representar data civil ISO como `AAAA-MM-DD` e instante como ISO 8601/RFC 3339 em UTC, com `Z` e precisão de milissegundos, salvo contrato justificado e explicitamente versionado. A representação interna não precisa ser idêntica à do arquivo; conversões preservam o valor e a precisão prometidos. Valores externos inválidos, ambíguos ou com precisão não representável sem perda exigem tratamento explícito, sem coerção silenciosa.
- Instantes podem ser apresentados no fuso local do dispositivo; datas civis mantêm o dia informado independentemente de fuso. Ausência, valor inválido e erro de leitura são distintos. Não inventar uma data de origem a partir de importação ou migração; o relógio local não garante ordenação monotônica.
- Verificar limites dos valores existentes, ida e volta, valores ausentes, datas inválidas, dias bissextos, mudanças de fuso e horário de verão, bem como funcionamento com polyfill. Migração e convivência com versões anteriores precisam preservar dados e tratar falhas. A [Change de datas](changes/datas-editoriais.md#padrão-de-datas-para-o-contrato) aplica o padrão ao Studio; suas decisões de produto e realização permanecem próprias.

### Identidade, ausência e troca

Identificadores de registros e classificações devem permanecer independentes de rótulos editáveis. Campos opcionais distinguem ausência de valores significativos como `false`, zero e coleção vazia; cada contrato explicita quando texto vazio é distinto de ausência. Dados derivados, como projeção textual para busca, devem ter fonte identificada e regra de atualização.

Ao evoluir ou trocar dados, explicitar versão, campos incluídos, referências necessárias e promessa de preservação. Não descartar silenciosamente campos desconhecidos, estrutura não reconhecida ou valores incompatíveis. Leitura inválida não autoriza tratar o acervo como vazio; conflitos e falhas parciais exigem resultado e recuperação explícitos. A [Change de schema](changes/schema-importacao-exportacao.md) especifica a proposta editorial e seus pontos ainda abertos; importação, exportação e backup não são capacidades presumidas.

## Verificação, observabilidade e evolução

Para cada Change, Specs deriva obrigações de comportamento (BR), qualidade (QR), verificação (VR) e observabilidade (OR) quando pertinentes; as siglas organizam perguntas e não substituem critérios ou evidência. Priorizar jornadas completas e invariantes, além de testes proporcionais a operações e fronteiras. Incluir estados vazios, rejeição, falhas de persistência e recuperação conforme o risco. Sinais locais devem distinguir sucesso, rejeição e falha sem registrar conteúdo privado; evidência de verificação não é, por si só, disponibilidade de produto.

Creative Trace descreve relações e origens do conteúdo; diagnóstico operacional explica o funcionamento do sistema; Changes registram decisões e evidências de engenharia. São finalidades distintas. Checks de dependência e ciclos podem ser automatizados quando a implementação existir; o script de boundaries declarado hoje aponta para arquivo ausente e não constitui enforcement. O contrato de colaboração vigente está em [AGENTS.md](../AGENTS.md); os nomes de skills propostos no brief são competências, não uma substituição automática das skills existentes.

## Ambiente e restrições executáveis
Os manifests declaram scripts de dev, build, typecheck, testes e boundaries. O script de boundaries aponta para um arquivo ausente, `tooling/check-boundaries.mjs`.

A instalação congelada offline foi verificada em cópia sem `node_modules` e sem cache de tarefas, com pnpm `10.6.5` e o store `v10` local já populado. O lockfile permaneceu idêntico e o build, os testes e o preview passaram a partir dessa instalação. A tentativa anterior havia parado por falta do tarball de `@babel/compat-data` no store usado naquela execução. Um ambiente com store vazio precisa obter as dependências registradas no lockfile, incluindo a revisão Git de `@deckjam/ui`. [Histórico da Change 01](changes/01-deckjam-ui.md) e [evidências da Change 08](changes/08-fundacao-visual-ui.md#resultados-e-evidências).
