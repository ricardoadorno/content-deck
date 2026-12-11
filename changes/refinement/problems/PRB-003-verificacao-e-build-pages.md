# Problem — Verificação e build do GitHub Pages

## Falha reportada e evidência

Em 11 de dezembro de 2026, o usuário informou que o deploy parou em `pnpm check`: o Prettier apontou seis arquivos versionados de `workspace/`. A reprodução local confirmou a falha. Após a formatação, o ESLint também apresentava erros por não reconhecer os ambientes de navegador e CommonJS do Workspace e por examinar cópias de dependências locais.

O workflow de [CI](../../../.github/workflows/ci.yml) executa `pnpm check` e Playwright antes do deploy; em seguida usa `GITHUB_PAGES=true` no build. Antes da correção, uma execução local com essa variável reutilizou o cache do build padrão e produziu caminhos `/assets/` em vez de `/content-deck/assets/`: a tarefa Turbo não declarava `GITHUB_PAGES` como entrada de ambiente.

O comando opcional `node workspace/tests/model.test.cjs`, documentado no Workspace, falhou localmente ao carregar a dependência Markdown sob o escopo ES module do repositório. O mesmo teste passou numa cópia temporária com escopo CommonJS e dependências locais. Além disso, `workspace/vendor` é ignorado pelo Git; isso merece investigação própria quanto à distribuição do Workspace, sem presumir impacto no deploy do aplicativo. O teste não faz parte do workflow citado.
