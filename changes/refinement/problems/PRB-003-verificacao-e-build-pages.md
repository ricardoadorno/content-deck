# Problem — Verificação e build do GitHub Pages

## Falha reportada e evidência

Em 11 de dezembro de 2026, o usuário informou que o deploy parou em `pnpm check`: o Prettier apontou seis arquivos versionados de `workspace/`. A reprodução local confirmou a falha. Após a formatação, o ESLint também apresentava erros por não reconhecer os ambientes de navegador e CommonJS do Workspace e por examinar cópias de dependências locais.

O workflow de [CI](../../../.github/workflows/ci.yml) executa `pnpm check` e Playwright antes do deploy; em seguida usa `GITHUB_PAGES=true` no build. Antes da correção, uma execução local com essa variável reutilizou o cache do build padrão e produziu caminhos `/assets/` em vez de `/content-deck/assets/`: a tarefa Turbo não declarava `GITHUB_PAGES` como entrada de ambiente.

O comando opcional `node workspace/tests/model.test.cjs`, documentado no Workspace, falhou localmente ao carregar a dependência Markdown sob o escopo ES module do repositório. O mesmo teste passou numa cópia temporária com escopo CommonJS e dependências locais. Além disso, `workspace/vendor` é ignorado pelo Git; isso merece investigação própria quanto à distribuição do Workspace, sem presumir impacto no deploy do aplicativo. O teste não faz parte do workflow citado.

## Artefato indisponível na publicação

Em 11 de dezembro de 2026, o usuário relatou que `deploy-pages@v4` não encontrou o artefato `github-pages`. Na [execução 48784593760](https://github.com/ricardoadorno/content-deck/actions/runs/48784593760), a API pública informa que `verify`, o build e o upload passaram; upload e tentativa de deploy terminaram em segundos consecutivos. A API de artefatos passou a listar `github-pages` como existente e não expirado. O aviso `punycode` não é o erro que interrompeu a etapa.

Uma [ocorrência documentada no projeto deploy-pages](https://github.com/actions/deploy-pages/issues/451) relata busca imediatamente após upload bem-sucedido retornando zero temporariamente. Esse atraso de visibilidade é uma hipótese compatível com a evidência, não uma causa interna comprovada para esta execução. A busca REST posterior e a busca interna do deploy não são necessariamente a mesma leitura. Repetir o job antigo inteiro também pode criar artefatos de mesmo nome na mesma execução.
