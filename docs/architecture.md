# Architecture — Content Deck

Responsável: Context. Referência inicial: brief de produto e engenharia. Stack e módulos abaixo são direção, salvo onde identificados como observados; não comprovam uma aplicação implementada.

## Stack de referência
| Tecnologia | Finalidade |
|---|---|
| TypeScript | Linguagem e contratos |
| React | Interface e composição |
| Vite | Desenvolvimento e build |
| `@deckjam/ui` | Biblioteca visual adotada; origem Git e limites de integração em [UI](changes/01-deckjam-ui.md) |
| CSS / Design Tokens | Estilização e temas, compatíveis com a biblioteca adotada |
| IndexedDB | Persistência local |
| pnpm Workspaces / Turborepo | Monorepo e coordenação de tarefas |
| Node.js / Node Test Runner | Tooling e testes de operações/regras |
| Playwright | Verificação E2E |
| Git / GitHub | Versionamento e organização |
| AGENTS.md / agentes / skills | Operação da engenharia (ver contrato) |

Sem backend, autenticação, banco remoto, infraestrutura distribuída ou provedores de IA no produto inicial. Storybook é possibilidade futura.

O brief indica React 19, Vite 6, TypeScript 5.8, pnpm 10 e Turbo 2 como referência. Somente TypeScript 5.8.3, Turbo 2.4.4 e pnpm 10.6.5 estão declarados no manifesto raiz; as versões da aplicação e sua compatibilidade ainda dependem de implementação e verificação. Node e requisitos da UI devem ser reconciliados antes de considerar o ambiente reproduzível.

## Unidades e fronteiras
App: entrega, apresentação, navegação e composição de fluxos. Module: autoridade semântica sobre capacidade, operações, dados, estados e invariantes. Package: recurso composável sob contrato identificável, sem apropriar-se da semântica de consumidores. Dependências públicas direcionadas: App → Module/Package; Module → Module/Package; Package → Package. Evitar ciclos estáticos entre fronteiras independentes; não confundir composição, dependência de código, fluxo em runtime e autoridade. Compartilhar armazenamento não significa compartilhar autoridade de mutação.

O workspace pnpm organiza instalação e execução de tarefas; ele não exige que cada conceito de produto seja um package. A aplicação pode conter módulos internos, com contratos públicos explícitos, sem publicar pacotes. A área `features/` é um local candidato para composição de interface e jornadas; não recebe automaticamente autoridade sobre dados. Uma fronteira independente só se justifica quando houver responsabilidade e contrato identificáveis. Novas abstrações devem responder a uma necessidade concreta.

```mermaid
flowchart LR
  Person[Pessoa] --> App[App web: navegação e composição]
  App --> Settings[Settings: preferências]
  App -. futuro .-> References[References: repertório]
  App -. futuro .-> Investigations[Investigations: investigação]
  App -. futuro .-> Artifacts[Artifacts: produção]
  App --> LocalUI[packages/ui: composição visual]
  App --> DeckUI[Dependência @deckjam/ui]
  LocalUI --> DeckUI
  Settings -. persistência local .-> Browser[(Armazenamento do navegador)]
  References -. candidato .-> Browser
  Investigations -. candidato .-> Browser
  Artifacts -. candidato .-> Browser
```

O diagrama descreve a direção e autoridades candidatas, não fluxos implementados nem obrigatoriedade de uma dependência direta de cada módulo ao armazenamento. A direção das setas representa uso, não propriedade dos dados. Relações adicionais entre módulos dependem de contratos e não podem formar ciclos estáticos. `@deckjam/ui` e `packages/ui` não decidem validação, persistência ou regras de produto.

### Operações, fluxos e contratos

Uma **operação** delimita um comportamento de uma autoridade, suas entradas, resultado e invariantes. Um **fluxo** compõe operações e interação para atingir um resultado; pode atravessar autoridades sem transferir a propriedade dos dados. Exemplos iniciais estão em [Fluxos](flows.md). Contratos públicos devem permitir ao consumidor distinguir sucesso, rejeição por dados inválidos e falha; detalhes de assinatura, erros e sincronismo são definidos na Change correspondente.

Uma tela pode ler dados de várias autoridades para apresentar uma visão composta. Ela não grava diretamente dados de outra autoridade nem usa suas estruturas internas como contrato. Escritas coordenadas que envolvam mais de uma autoridade precisam explicitar consistência, falhas parciais e recuperação; não se presume transação distribuída ou atomicidade entre operações.

## Topologia e estado observado
```text
apps/content-deck/
  src/app/
  src/features/
  src/modules/settings/
  src/main.tsx
  tests/unit/
  tests/e2e/
packages/ui/               # composição local de UI complexa não coberta por @deckjam/ui
tooling/                  # quando necessário (na raiz)
docs/                      # todo conhecimento e Changes
.agents/                   # quatro definições, cinco skills
AGENTS.md
package.json
pnpm-workspace.yaml
turbo.json
```
O diagrama expressa uma direção, não uma árvore implementada. Foram observados os manifests e a configuração do workspace; `apps/` está vazio, sem app, módulos ou testes versionados. `packages/ui` é autorizado para composição local, com identidade distinta da dependência Git `@deckjam/ui`; sua instalação e implementação são acompanhadas na [Change UI](changes/01-deckjam-ui.md). O app pode consumir a biblioteca diretamente e/ou componentes locais; nenhum pacote de apresentação deve assumir autoridade de dados ou regras de domínio. `docs/changes/` contém as Changes; não criar `product/` ou `specs/` na raiz.

## Autoridades candidatas
| Module | Autoridade proposta |
|---|---|
| Settings | Preferências/configurações; único módulo relatado no scaffold |
| References | Referências, repertório e classificação |
| Investigations | Perguntas, alternativas e decisões |
| Artifacts | Documentos, composição e produção |

Todos são direções, não componentes existentes neste checkout. Collections, busca, Creative Trace e backup podem começar como operações/fluxos locais. Áreas de navegação não exigem correspondência um a um com módulos. Não promover módulos ou criar interfaces de armazenamento genéricas sem justificativa. IndexedDB é direção para acervo, não uma alegação sobre código existente; a persistência de preferências deve ser decidida e verificada na Foundation.

## Estado e integridade
Distinguir estado de UI, estado de operação e estado durável; explicitar quem pode escrever dados. Persistência e recuperação precisam preservar referências entre registros. Transações, migrações e versionamento de dados são decisões a refinar na mudança pertinente; não definir schemas especulativos. Falha de escrita não é sucesso, e recuperação não deve sobrescrever dados indevidamente.

| Categoria | Exemplo | Fonte e cuidado |
|---|---|---|
| Apresentação | diálogo aberto, item selecionado, rascunho | Interface; não pressupõe persistência. |
| Operação | carregando, rejeitada, falhou, concluída | Resultado da operação; concluir apenas após seu efeito confirmado. |
| Durável | preferências e referências salvas | Autoridade responsável e armazenamento local; gravação pode falhar. |
| Derivado | tema efetivo em modo sistema, lista filtrada | Calculado a partir de fontes identificadas; evitar duplicar como verdade persistida. |

O armazenamento do navegador tem limites de disponibilidade e pode ser limpo ou ficar inacessível. Ausência de dados não equivale a erro de leitura; recuperação e backup requerem desenho próprio. O sistema não promete sincronização ou recuperação entre dispositivos no MVP. Conteúdo privado não deve aparecer em logs ou ser enviado para serviços externos por padrão.

**Preferências:** a direção para este MVP é vinculá-las ao armazenamento local do navegador e dispositivo usados; limpar dados do site pode removê-las. A aplicação deve distinguir valor em uso de valor persistido. Se uma mudança de preferência falhar ao salvar, proposta para Foundation: manter o valor aplicado somente na sessão, sinalizar claramente que não foi salvo e oferecer nova tentativa; ao recarregar, recuperar o último valor efetivamente salvo. A interação exata e o tratamento de falhas de restauração devem ser consolidados por Specs na Change. O [Notion documenta as opções de aparência](https://www.notion.com/help/account-settings), mas este comportamento de falha é uma adaptação proposta para o Content Deck, não uma alegação sobre o Notion.

## Verificação, observabilidade e evolução

Para cada Change, Specs deriva obrigações de comportamento (BR), qualidade (QR), verificação (VR) e observabilidade (OR) quando pertinentes; as siglas organizam perguntas e não substituem critérios ou evidência. Priorizar jornadas completas e invariantes, além de testes proporcionais a operações e fronteiras. Incluir estados vazios, rejeição, falhas de persistência e recuperação conforme o risco. Sinais locais devem distinguir sucesso, rejeição e falha sem registrar conteúdo privado; evidência de verificação não é, por si só, disponibilidade de produto.

Creative Trace descreve relações e origens do conteúdo; diagnóstico operacional explica o funcionamento do sistema; Changes registram decisões e evidências de engenharia. São finalidades distintas. Checks de dependência e ciclos podem ser automatizados quando a implementação existir; o script de boundaries declarado hoje aponta para arquivo ausente e não constitui enforcement. O contrato de colaboração vigente está em [AGENTS.md](../AGENTS.md); os nomes de skills propostos no brief são competências, não uma substituição automática das skills existentes.

## Ambiente e restrições executáveis
Observados `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.base.json` e lockfile. O manifesto fixa pnpm 10.6.5 e declara Node `>=22.16.0`; no ambiente de inspeção, Node 26.14.0 e pnpm 10.6.5. Existem scripts para dev, build, typecheck, testes e boundaries, mas apontam em parte para app, testes e tooling ausentes; não são evidência de checks funcionais. O checkout local da UI declara Node `^22.22.0 || >=24`: o limite do projeto precisa ser reconciliado ao integrar. CI, browser e observabilidade não foram demonstrados. Ver [Foundation](changes/00-foundation.md).
