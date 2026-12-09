# Desenvolvimento local do ecossistema Deck

## Integração do Content Deck

O catálogo pnpm foi reconstituído e fixado em lockfile. Typecheck, build, build do Storybook e os 49 testes de stories em cada tema passaram. O comando `pnpm pack` empacota a API de origem, resolve as entradas `catalog:` para versões concretas e mantém React como peer. O Content Deck instala esse arquivo como dependência com integridade fixada. O bundler do consumidor compila o CSS com Tailwind 4.

O arquivo do consumidor é uma distribuição privada, gerada a partir deste repositório. Para atualizar a UI, gere um pacote com a nova versão e atualize a dependência e o lockfile do produto. Publicação em registry continua sendo uma etapa separada.

## Diagnóstico anterior em 2026-12-04

Os diretórios irmãos são `learning-deck`, `content-deck`, `roguelike-deck`, `agent-deck` e `packages/ui`. Os cinco são raízes Git separadas; somente learning tinha histórico existente. Os outros quatro foram inicializados sem commits nem remotes: seus arquivos estão sem rastreamento. Não há histórico de UI disponível a preservar neste ambiente. Não faça commit automático de arquivos sem antes inspecioná-los. O lockfile não rastreado de learning já existia.

`packages/ui` é o catálogo React 19/Vite/Tailwind 4 existente, com componentes Base UI; suas exportações apontam para código-fonte. O `catalog:` pnpm do manifesto era provido por um workspace ausente: `pnpm install --offline --ignore-scripts --lockfile=false` falhou por falta da entrada `react`. A instalação, build, declarações TypeScript, estilos e API pública não foram validados. Recupere o catálogo e lockfile originais ou estabeleça versões compatíveis e teste-as antes de considerar a UI independente operacional. O README anterior apontava para uma raiz de monorepo inexistente.

Content é React 19/Vite 6 e já possui `packages/ui` distinto, anteriormente com o mesmo nome da UI canônica, outra paleta CSS e API `Button`/`Panel`. Seu app usa os dois componentes e seus estilos e seu verificador de fronteiras referencia aquele diretório. Não substitua esse pacote com um link sem migrar API e estilos, testar tema/densidade e adaptar o verificador: o componente `Panel` não existe na UI canônica. Learning é React 19/Vite 6, mas ainda não depende da UI. Roguelike usa TypeScript e renderer próprio, não React; compartilhe tokens e especificações quando houver adaptação validada. Agent contém documentação sem aplicação/frontend implementado.

## Workspaces e agentes

Abra `workspaces/{learning,content,roguelike,agent}.code-workspace` ou `workspaces/ecosystem.code-workspace` a partir do diretório pai. Cada workspace individual expõe produto e UI, sem duplicação. VS Code não concede permissões de sandbox: inicie o agente com o produto como diretório principal e `packages/ui` como raiz adicional gravável usando o mecanismo suportado pela ferramenta. Neste ambiente a raiz gravável `/home/wsl-debian/projects` inclui ambos; outras sessões precisam configurar suas próprias permissões. Leia `AGENTS.md` dos dois repositórios e use `git -C <diretório> status` em cada um antes de editar. Não se constatou que outras ferramentas agentic tenham acesso de escrita configurado.

## Opções de evolução registradas no diagnóstico inicial

1. Restaurar versões e lockfile da UI e obter instalação/build/testes independentes. Definir publicação real com artefatos JS, CSS e declarações, React como peer e verificação de pacote empacotado; o build atual produz o playground, não uma biblioteca distribuível.
2. Migrar cuidadosamente a UI específica de Content, preservando comportamento e design existente, e verificar a fronteira e os testes. Só então remover a cópia substituída, com preservação dos arquivos e revisão dos diffs. Não há atualmente uma fonte física única.
3. Avaliar `link:` para desenvolvimento pnpm dos apps React, ajustando resolução de dependências e deduplicação React, Vite `server.fs.allow`, Tailwind e HMR conforme testes. Uma dependência `link:` commitada pode quebrar CI e instalações de outros desenvolvedores; preferir mecanismo local reversível, com CI usando uma versão fixa real da biblioteca. Nenhum link foi instalado ou validado.
4. Criar testes que alterem um componente e observem a atualização em cada consumidor, incluindo estilos, React único e TypeScript; testar pipelines em checkouts independentes. Criar adaptadores de tokens para outras tecnologias somente quando necessários.

## Distribuição futura

A UI está marcada `private: true` e não há registry nem pipeline de publicação configurados. Após preparar build de biblioteca, testes, artefatos e processo de versão, publicar versões imutáveis em registry apropriado e fixar versões e lockfiles nos consumidores. Desenvolvimento local e CI devem ser exercitados separadamente; não introduzir serviços até haver necessidade.
