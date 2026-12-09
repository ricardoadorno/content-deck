# VAL-005 Validar a fundação e o DeckJam UI

**Change responsável.** [CHG-005](change.md#identidade). Este ticket entrega apenas automação complementar e artefatos de reprodução para a fundação e N10. [Spec do scaffold](spec.md#verificação) · [Plano de verificação](plan.md#verificação-do-scaffold) · [Evidências esperadas](../refinement/SPEC-001-primeiro-recorte.md#execução-e-evidências)

**Dependências.** Checkout avaliado com o Package da UI no workspace e as verificações existentes. Evidência de execução hospedada depende de um run do workflow para a revisão avaliada.

## Jornada automatizada

1. A partir de um checkout limpo, registrar revisão e versões de Node e pnpm. Rodar `pnpm install --frozen-lockfile` e conferir a resolução local do Package. Rodar `pnpm check` e produzir os resultados das verificações de grafo, tipos, testes e build.
2. Reutilizar `apps/web/tests/scaffold.spec.ts` para verificar, no build servido da revisão do scaffold, navegação e recarga da rota técnica, fontes oficiais carregadas, tema claro e escuro, foco e acionamento de teclado. Verificar largura de 320 px e axe nos dois temas.
3. Relacionar o workflow à revisão em avaliação. Registrar resultados de instalação congelada, `pnpm check` e etapa Chromium hospedada. Na ausência de run, deixar documentada a evidência hospedada pendente para Validator.

## Evidência e inspeção

- Anexar `scaffold-claro`, `scaffold-escuro` e `scaffold-foco-320`, além da saída de instalação e dos checks. Comparar o estado claro e o foco com referências revisáveis da superfície técnica. Conferir tema, estilos e legibilidade sem extrapolar a evidência local para CI.
- Complementar a suíte existente com captura de evidências e entregar roteiro de checkout limpo, dependências do navegador, comandos e consulta ao CI. Comando seletivo `pnpm test:e2e apps/web/tests/scaffold.spec.ts`.
