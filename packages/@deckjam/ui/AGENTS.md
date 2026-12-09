# Deck UI

- Consulte `DESIGN.md` para intenção visual, `src/styles/theme.css` para valores e `components.json` para a base shadcn.
- Leia `../../.agents/skills/shadcn/SKILL.md` e as habilidades oficiais do Storybook antes de criar ou alterar UI. Confirme as APIs no código instalado e use as primitivas Base UI por composição.
- Procure em `src/components/ui` e `src/components/patterns` antes de adicionar um componente. Use tokens semânticos, variantes existentes e labels acessíveis. Mantenha regras de domínio em `src/features`.
- Inspecione diffs do registry antes de atualizar componentes. Preserve foco, semântica, seleção, teclado e retorno de foco das primitivas.
- Exercite estados reais, textos longos e viewports estreitos nos dois temas. Atualize as stories e rode as verificações aplicáveis de `README.md`. Registre decisões de marca ou arquitetura em `docs/design-decisions.md`.
- Use `pnpm test:stories` para validar o catálogo nos dois temas.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   pnpm exec storybook tools test run [files...]   # every story, or these story files
   pnpm exec storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Governança do ecossistema Deck

Este repositório é a fonte pretendida da linguagem visual e dos componentes compartilhados dos quatro produtos. Todos podem contribuir. Produtos podem depender da UI; a UI nunca depende de produtos, modelos ou regras de negócio, bancos, serviços de backend ou estado global específico de aplicação. O playground não define dependências da API pública.

Antes de criar componentes, procure os existentes e avalie composição e escopo transversal; mantenha necessidades específicas no produto e não generalize experimentos prematuramente. Use os tokens, tipografia, espaçamento, cores semânticas, superfícies, ícones, estados, temas e padrões acessíveis existentes. Considere todos os consumidores, preserve compatibilidade quando possível e documente mudanças incompatíveis e sua migração.

Verifique o estado Git antes de editar e preserve trabalho de outras pessoas e agentes. Registre mudanças de produto e UI separadamente em seus próprios repositórios. Uma única cópia é compartilhada: coordene alterações simultâneas; para experimentos isolados use branches e Git worktrees temporários com estratégia explícita de integração.

Consulte `docs/ecosystem-local.md` para caminhos, limitações atuais e instruções de desenvolvimento. As instruções de Storybook acima aplicam-se às alterações visuais.
