# CHG — Nano Settings

**Intenção fornecida:** entregar scaffold independente e nano-MVP de configurações básicas. **Propostas de design:** nome, tema, densidade, salvar explicitamente, descartar e reset confirmado; armazenamento IndexedDB separado. Sem autorização de deploy.

## Requisitos candidatos definidos para esta entrega
- BR-01: carregar defaults em ausência de registro; editar nome, tema e densidade; salvar e aplicar após confirmação de persistência.
- BR-02: recarregar e recuperar preferências na mesma origem; descartar alterações sem persistir.
- BR-03: reset confirmado restaura apenas configurações.
- QR-01: nome válido e opções restritas; rejeição não altera registro.
- QR-02: falhas de leitura/escrita não geram sucesso falso nem sobrescrita automática de dado inválido.
- VR-01: jornada real navegador salvar → recarregar → descartar → reset → recarregar; comparar estado e UI.
- VR-02: verificar rejeição e falha de gravação, preservando estado; testar validação e resultado das operações.
- OR-01: distinguir load/save/reset e outcomes success/rejected/failure, correlacionados por ID de operação e duração.
- OR-02: sinais sem conteúdo do workspace ou mensagens sensíveis; confrontar sucesso com efeito real, não usar sinal como único oráculo.

## Delta
App Settings, Module Settings, Package UI mínimo, testes, check limitado, docs, skills e AGENTS. Sem Library/Lab/Studio, backup, IA ou Storybook. Não são definidos SLOs.

## Estado e evidência
Implementação gerada, requisitos candidatos, aceitação humana pendente. Consulte [evidência](../docs/verification.md). Integração Git e disponibilização não realizadas. Não alterar estado para aceito sem critérios/evidências suficientes.
