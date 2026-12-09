# Stack e política de dependências

## Fundação

| Área | Desenho da CHG-005 | Autoridade da configuração |
| --- | --- | --- |
| Runtime e linguagem | Node 26 LTS, TypeScript estrito, React 19 e React DOM na mesma versão. | Runtime comum ao checkout e ao CI. Configuração-base TypeScript na raiz, opções de navegador e transformação de JSX no App. |
| Desenvolvimento e distribuição | Vite 8, plugin React, React Router em modo declarativo e build estático. | O App escolhe entradas, configura o bundler e define as rotas. |
| Workspace e cache | pnpm 12, lockfile único e Turborepo. | A raiz fixa o gerenciador, mantém o catálogo usado pela UI e define a orquestração. Cada workspace declara o que importa diretamente. |
| Interface | `@deckjam/ui` via workspace local, com Tailwind 4 no build. | A biblioteca fornece os fundamentos. O App configura o consumo. |
| Qualidade | ESLint, Prettier, Vitest, Playwright, axe e dependency-cruiser. | Configurações comuns na raiz e testes junto à responsabilidade que verificam. |
| CI | GitHub Actions. | Mesmo runtime, gerenciador, lockfile e comandos de verificação. |

As versões efetivas neste checkout vivem no [manifesto da raiz](../../package.json), no [manifesto web](../../apps/web/package.json) e no [lockfile](../../pnpm-lock.yaml). A [validação](../../changes/CHG-005-scaffold-tecnico/change.md#validation) registra as condições de instalação verificadas. [Node.js Releases](https://nodejs.org/en/about/previous-releases) · [Vite](https://vite.dev/guide/)

## Adoção por necessidade

CodeMirror, remark, React Markdown, Dexie e Zod têm papéis definidos nos respectivos desenhos. O primeiro uso determina o ponto de instalação e valida a compatibilidade real. Testing Library, user-event e fake-indexeddb entram com os testes que precisam dessas ferramentas. dnd-kit, TanStack Table/Virtual, date-fns, MiniSearch, react-resizable-panels, rehype-sanitize, Zustand, XState e `@xyflow/react` são opções conforme os comportamentos exigirem. A aplicação usa APIs nativas de estado, arquivos e criptografia quando elas cobrem o caso.

Adições e atualizações declaram o consumidor real, revisam peers e dependências transitivas relevantes e atualizam o lockfile junto ao manifesto. Ao extrair configurações para um Package, registrar quem o consome e qual política compartilhada ele centraliza.
