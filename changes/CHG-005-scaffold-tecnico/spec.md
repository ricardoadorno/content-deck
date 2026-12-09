# Especificação do scaffold técnico

## Checkout executável e verificável

O [plano](plan.md) e o [contrato da toolchain](../../docs/contracts/toolchain.md) definem a estratégia e a interface de comandos. A CHG-005 entrega um App React em `apps/web`, servido pelo Vite e compilado para distribuição estática. A página inicial e uma rota técnica acessível por link fornecem a superfície mínima para exercitar carregamento direto, recarga, UI oficial e navegação. As rotas técnicas ficam fora do vocabulário do Studio e da Library.

O manifesto do App contém `"@deckjam/ui": "workspace:*"`, resolvido para o manifesto em `packages/@deckjam/ui`. A raiz reconhece workspaces com escopo e resolve os catálogos usados pela UI em uma instalação única. A entrada CSS usa estilos oficiais e registra código do consumidor para o Tailwind. A composição mostra um componente oficial com foco de teclado e uma forma de alternar claro/escuro para a prova. O verificador de arquitetura resolve cada Package com escopo até seu manifesto e suas entradas públicas.

A raiz expõe os comandos do contrato. A verificação de grafo usa dependency-cruiser com regras para imports resolvidos e cobre alcance, superfícies públicas e ciclos entre unidades independentes. Com apenas o App, exercitar as regras em exemplos pequenos separados da aplicação. Evitar diretórios de domínio e serviços sem consumidores.

## Verificação

O [VAL-005](validation-ticket.md) detalha o roteiro reproduzível e as capturas da superfície técnica.

- Instalar em diretório limpo com lockfile congelado e executar `pnpm check`.
- Conferir rotas, recarga, teclado, aplicação do tema e axe com Playwright sobre o build estático.
- Executar CI com Node/pnpm alinhados e a UI presente no mesmo checkout. Confirmar que o lockfile liga o App ao workspace em `packages/@deckjam/ui` e que a etapa de instalação não precisa de credencial exclusiva para a UI.

## Unidade de execução

Materializar a fundação do repositório, o App e as verificações em uma unidade de trabalho sob a CHG-005. Resolver os manifestos e a forma de instalação da UI antes de verificar build e browser. Reportar o checkout usado, comandos executados e pendências. [Contrato de consumo](../../docs/design/design-system.md) · [Estratégia de verificação](../../docs/design/verification.md)
