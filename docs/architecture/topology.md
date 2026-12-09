# Topologia do monorepo

A topologia planejada tem uma raiz privada e uma aplicação inicial. Novas unidades de workspace entram conforme surgem consumidores e fronteiras concretos.

| Localização | Responsabilidade |
| --- | --- |
| Raiz do repositório | Manifesto privado, versão do gerenciador, workspace, lockfile e configuração de ferramentas usada por todo o repositório. |
| `apps/web/` | Manifesto do aplicativo, configuração Vite e TypeScript, HTML de entrada e testes de integração por navegador. |
| `apps/web/src/app/` | Inicialização, roteamento, providers e composição global à medida que ganham responsabilidades próprias. |
| `apps/web/src/modules/` | Capacidades válidas dentro do App web. |
| `apps/web/src/packages/` | Mecanismos técnicos do App web. |
| `packages/@deckjam/ui/` | Design System oficial como Package global. O diretório `@deckjam` agrupa o escopo e a unidade é `ui`. |
| `modules/` e `packages/` | Unidades de workspace de alcance global, conforme suas respectivas autoridades. |
| `tooling/` | Mecanismos auxiliares quando uma configuração de raiz precisar de implementação própria. |
| `docs/`, `changes/` e `research/` | Conhecimento técnico, histórico de transformação e investigação técnica. |
| `.github/workflows/` | Integração contínua com a mesma toolchain usada localmente. |

## Workspace com escopo

O pnpm inclui `packages/@deckjam/*` além das unidades sem escopo em `packages/*`. A raiz fornece a política de instalação e o catálogo que resolve as versões declaradas com `catalog:` pela UI. O App consome `@deckjam/ui` com `workspace:*`. O grafo trata cada manifesto sob o diretório de escopo como uma unidade distinta.

O build Vite do App compila os fontes expostos pela UI. Os comandos do playground, catálogo e testes do pacote são chamados explicitamente pelo filtro pnpm. Isso mantém o fluxo diário da web independente da execução do playground.

## Importações e promoção

A entrada pública fica próxima à unidade. Uma unidade empacotada publica suas entradas no manifesto. Uma unidade local expõe a superfície adequada por arquivo de entrada ou caminhos públicos intencionais. Relações globais não podem alcançar código privado de uma aplicação. A análise de dependências usa o caminho resolvido e considera aliases e dependências de tipos quando pertencem ao grafo arquitetural.

Na promoção de uma unidade, revisar quem passa a consumi-la, a estabilidade de sua superfície e se suas dependências continuam válidas fora do App. Estado e regras semânticas permanecem no Module responsável. A promoção preserva as dependências permitidas pela [constituição](constitution.md#identidades-e-localidade).
