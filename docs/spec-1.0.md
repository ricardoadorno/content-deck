**Versão:** 1.0 final · 3 de dezembro de 2026\
**Status:** especificação normativa consolidada; adoção e validação prática em aberto.

Spec é um modelo progressivo de engenharia de software para colaboração entre humanos e agentes. Integra significado de produto, arquitetura técnica, gestão de mudanças, confiabilidade, observabilidade, entrega e conhecimento durável, sem impor topologia, ferramenta ou processo universal.

Sua tese é que uma funcionalidade não se resume à implementação: ela deve realizar um comportamento autorizado, possuir capacidade permanente de demonstrar suas garantias e permitir compreender sua execução. Implementação, verificação e observabilidade são compromissos constitutivos da engenharia, não atividades posteriores. O agente compreende e opera artefatos de produto e engenharia, sem receber automaticamente autoridade sobre o produto.

A estrutura cresce; a constituição permanece. Um protótipo pode ser um arquivo e uma conversa. Um sistema maduro pode conter aplicações, módulos, packages, especificações, dezenas de equipes e ambientes de execução distribuídos. Ambos podem seguir o mesmo modelo.

# 1. Escopo e leitura normativa

O modelo distingue quatro dimensões complementares: Product Model (significado), Software Architecture (materialização), Evolution Model (transformação) e Engineering Harness (execução). Verificação, observabilidade, conhecimento, autoridade, contratos e governança são capacidades transversais de primeira classe. Não constituem camadas de runtime nem serviços obrigatórios. A obrigação de considerar verificação e observabilidade é universal; sua materialização é proporcional ao escopo e ao risco.

| Termo normativo | Interpretação |
| - | - |
| DEVE / NÃO DEVE | Invariante do modelo quando aplicável ao escopo. |
| RECOMENDA-SE | Padrão inicial; pode ser substituído por alternativa justificada. |
| PODE | Mecanismo opcional, materializado quando oferecer valor. |

Uma regra aplicável não implica um arquivo obrigatório. Uma decisão pode estar no código, em uma issue, em uma conversa registrada ou em um documento, desde que o nível de risco permita recuperá-la com confiabilidade. O objetivo é estabelecer semântica e garantias, não maximizar artefatos.

O modelo não prescreve linguagem, OOP ou programação funcional, framework web, banco de dados, monorepo, microservices, Scrum, Shape Up, uma plataforma de tickets, número de agentes, DSL, pipeline SDD universal ou sistema de documentação específico. Não inclui product discovery autônomo, pesquisa de usuários, estratégia comercial ou priorização de negócio pelo agente.

# 2. Constituição

| ID | Princípio | Regra prática |
| - | - | - |
| P01 | Behavior first | Começar por comportamentos, necessidades ou garantias; não antecipar estruturas sem razão. |
| P02 | Authority defines boundaries | Identificar quem determina regras, estados, contratos e decisões. |
| P03 | Semantic locality | Manter o conhecimento e o comportamento no menor escopo semanticamente suficiente. |
| P04 | Intentional coupling | Aceitar ferramentas diretamente onde são necessárias; conter a propagação de seus detalhes. |
| P05 | Boundary before abstraction | Modularizar por fronteiras reais; criar abstrações apenas quando justificadas. |
| P06 | Explicit composition | Tornar contratos, dependências e composição identificáveis. |
| P07 | Governed emergence | Evoluir estruturas sem violar invariantes; antecipar fronteiras quando riscos conhecidos exigirem. |
| P08 | Progressive maturity | Materializar apenas a estrutura e o processo suficientes para a realidade atual. |
| P09 | Human-owned product intent | O agente não inventa nem aprova objetivos, necessidades ou escopo de produto. |
| P10 | Intent preservation | Preservar propósito, requisitos, não objetivos e decisões relevantes ao longo de mudanças. |
| P11 | Evidence over assertion | Distinguir intenção, implementação e observação; verificar alegações proporcionalmente. |
| P12 | Knowledge convergence | Atualizar conhecimento durável quando a realidade ou as decisões mudarem. |
| P13 | Mechanical governance | Automatizar políticas determinísticas quando o custo e risco justificarem. |
| P14 | Proportional engineering | Abstração, documentação, verificação e coordenação devem justificar seu custo. |
| P15 | Reliability over coverage | Otimizar confiança nas garantias, não percentuais de cobertura. |
| P16 | End-to-end priority | Dar primazia semântica a fluxos reais e completos; complementar com verificações especializadas. |
| P17 | Verification as a requirement | Definir e documentar obrigações e cenários relevantes antes da implementação correspondente. |
| P18 | Independent expectations | Não permitir que a implementação redefina silenciosamente seus critérios de aceitação. |
| P19 | Executable evidence | Verificar garantias por evidências reproduzíveis, identificando condições e lacunas. |
| P20 | Observability as a requirement | Toda feature deve explicitar como seus resultados e falhas relevantes serão observados. |
| P21 | Semantic instrumentation | Produzir sinais que respondam perguntas relevantes sobre comportamento e mecanismos. |
| P22 | Correlated execution | Correlacionar etapas, tentativas e efeitos de fluxos quando necessário. |
| P23 | Observable verification | Verificar a instrumentação e utilizar sinais como evidência complementar. |
| P24 | Proportional telemetry | Limitar coleta, exposição, custo e retenção à finalidade legítima. |

Quando princípios entrarem em conflito, preservar primeiro segurança, integridade de dados, obrigações externas e autoridade aprovada; em seguida, buscar a menor estrutura suficiente. Uma exceção deve ser delimitada, justificada e registrada quando relevante. Não usar flexibilidade como permissão para ignorar garantias.

# 3. Modelo conceitual integrado

```mermaid
flowchart TD
    I[Authorized product intent] --> F[Feature and constraints]
    F --> R[Behavior and quality requirements]
    F --> V[Verification requirements]
    F --> O[Observability requirements]
    R --> C[Change]
    V --> C
    O --> C
    W[Work items] --> C
    C --> D[Design and plan]
    D --> S[Behavior implementation]
    D --> T[Executable verification]
    D --> M[Instrumentation and operational queries]
    S --> E[Evidence and acceptance]
    T --> E
    M --> E
    E --> L[Integration and release]
    L --> P[Operational feedback]
    E --> K[Knowledge convergence]
    P --> K
    K --> F
```

O diagrama representa relações possíveis, não uma sequência mandatória. Uma correção pode nascer de evidência operacional; um requisito pode ser refinado durante o design; uma release pode agrupar diversas mudanças.

| Natureza | Elementos essenciais |
| - | - |
| Produto | Product, Goal, Problem, Feature, Journey, Requirement, Constraint, Limitation, Scope |
| Estrutura | App, Module, Package, Boundary |
| Comportamento | Operation, Flow, State, Contract |
| Trabalho e evolução | Initiative, Epic, Story, Task, Bug, Change, Plan, Release |
| Conhecimento | Fact, Hypothesis, Decision, Evidence, Specification, Changelog |
| Governança | Authority, Policy, Check, Approval, Exception |
| Harness | Context, Tool, Skill, Environment, Feedback |
| Verificação | Verification Requirement, Scenario, Oracle, Test, Evidence |
| Observabilidade | Observability Requirement, Observable Outcome, Signal, Signal Contract, Instrumentation, Correlation, SLI, SLO |

Não implementar uma classe ou schema para cada termo. Esse vocabulário estabelece como interpretar informações e relações. Um conceito só precisa de identidade persistente quando deve ser referenciado, mantido, verificado ou coordenado independentemente. A granularidade depende do problema.

# 4. Software Architecture

## 4.1. Apps, Modules e Packages

| Papel | Definição | Autoridade e exemplos |
| - | - | - |
| App | Unidade de entrega que estabelece uma superfície de interação ou execução. | Composição, roteamento, transporte, apresentação e políticas locais de entrega. Web, API, CLI, worker. |
| Module | Unidade responsável por uma capacidade semanticamente identificável no sistema. | Regras, operações, estado e invariantes da capacidade. Orders, Payments, Documents. |
| Package | Unidade que fornece recursos composáveis sob contrato identificável. | Mecanismo próprio, sem apropriar-se da semântica dos consumidores. UI, PDF, database, messaging, telemetry. |

Uma App pode conter operações exclusivas, módulos e recursos locais. Um Module não precisa possuir banco, entidade, serviço de rede ou classes; pode ser uma pequena função pura quando essa é sua fronteira suficiente. Um Package pode possuir estado, políticas e invariantes próprios (por exemplo, o formato aceito por um parser), mas não deve determinar regras de negócio que pertencem aos consumidores.

Package é um papel convencional neste modelo; não se confunde com um pacote npm. Apps e Modules podem ser empacotados tecnicamente como bibliotecas. Platform permanece como conceito de infraestrutura e engenharia, não como quarta categoria obrigatória de código.

## 4.2. Operation e Flow

Operation é um comportamento delimitado por entradas, precondições, transformação, resultados e efeitos observáveis. Flow é uma composição coordenada de operações orientada a um resultado. Um fluxo pode pertencer a uma App, a um Module ou atravessar diferentes unidades sob coordenação explícita.

O contrato de uma operação pode especificar tipos, invariantes, autorização, efeitos, falhas, consistência, idempotência e condições temporais quando relevantes. Isso não exige que toda função tenha uma interface, um arquivo de contrato ou um objeto Result. Contratos de verificação e observabilidade devem identificar os resultados e efeitos relevantes e, quando aplicável, sinais que permitam investigar a execução. Não confundir contrato de negócio com esquema de telemetria.

Operações de baixo nível podem não possuir significado de produto. Uma Feature pode corresponder a diversas operações e módulos; não forçar uma correspondência 1:1 entre a visão de produto e a estrutura do código.

## 4.3. Boundary e Authority

Uma fronteira identifica responsabilidade, contrato público e implementação privada. A autoridade responde por uma verdade ou decisão dentro de um escopo; autorização é a permissão concedida a um participante para atuar. Não são sinônimos.

Exemplo: Orders decide se um pedido pode ser cancelado. Payments decide se uma transação pode ser estornada. Checkout pode coordenar ambos. Uma projeção de pagamentos no dashboard não adquire autoridade sobre a transação.

Um módulo pode possuir dados em um banco compartilhado. Outros módulos não devem modificar diretamente esses dados sem contrato ou decisão explícita que preserve invariantes. Uma leitura compartilhada, projeção ou consulta interdomínio pode ser legítima, desde que seu significado, consistência e responsabilidade sejam claros.

## 4.4. Dependências e composição

As relações típicas de dependência estática entre unidades de um mesmo escopo são:

| Consumidor | App | Module | Package |
| - | - | - | - |
| App | Não por padrão | Sim, por contrato público | Sim |
| Module | Não | Sim, por contrato público | Sim |
| Package | Não | Não quando o módulo é seu consumidor/domínio específico | Sim, por contrato público |

Essa matriz descreve dependências de código entre unidades, não relações de comunicação em runtime. Uma App pode chamar outra App por HTTP ou eventos. Um recurso genérico pode receber callbacks e dados do consumidor sem importá-lo. Uma App que contém um módulo local pode compô-lo normalmente.

Dependências estáticas cíclicas entre fronteiras independentes DEVEM ser evitadas e, quando mecanicamente identificáveis, rejeitadas; ciclos de runtime podem ser legítimos, desde que causalidade, falhas e terminação sejam tratados. Não criar uma regra que proíba loops de interação legítimos.

Consumidores não devem importar detalhes internos de outra fronteira declarada. A API pública pode ser um export de função, schema, endpoint, evento ou protocolo. Não é obrigatório usar um barrel file se ele não oferecer valor.

O grafo de contenção, o grafo de imports, o grafo de interações e o grafo de autoridade são projeções distintas. Não os confundir.

## 4.5. Recursividade delimitada

Uma App pode conter módulos e packages locais; Modules podem conter submódulos ou recursos locais; Packages podem conter componentes menores. A decomposição deve revelar responsabilidade e reduzir custo de mudança. Evitar árvores recursivas decorativas.

Promover uma unidade para um escopo superior quando houver autoridade independente, múltiplos consumidores com significado comum, isolamento necessário ou pressão operacional concreta. A promoção amplia sua superfície de contrato e precisa justificar esse custo. Reutilização isolada não é evidência suficiente; duplicações pequenas e semanticamente diferentes podem ser preferíveis a uma abstração compartilhada.

Um módulo não deve depender de detalhes de uma App consumidora. Se uma necessidade de integração surge, considerar primeiro composição na App, uma operação pública, uma dependência injetada delimitada ou um evento, conforme o significado.

## 4.6. Organização interna

Organizar código por comportamento e responsabilidade, preferindo vertical slices. Agrupar mecanismos técnicos locais quando isso melhorar coesão; criar subdivisões horizontais internas apenas quando houver benefício demonstrável.

```text
modules/
  orders/
    public.ts
    create/
      execute.ts
      execute.test.ts
    cancel/
      execute.ts
      execute.test.ts
    rules.ts
    errors.ts
    persistence.ts
```

Essa estrutura é ilustrativa. Não replicar arquivos vazios, serviços, interfaces ou repositories por simetria. Um único arquivo pode ser suficiente. Também não impor um limite universal de linhas; observar navegabilidade, complexidade e coesão.

## 4.7. Localidade de verificação e observabilidade

Cada unidade possui as verificações e a semântica dos sinais que correspondem à sua responsabilidade. A App verifica sua superfície de entrega e instrumenta transporte, apresentação ou execução. O Module verifica invariantes e operações e define os sinais de sua capacidade. O Package verifica e instrumenta o mecanismo que oferece, sem assumir a semântica de seus consumidores.

Cenários E2E que atravessam unidades pertencem ao menor escopo que compreende a jornada completa, normalmente uma App ou o sistema. Não forçar sua localização dentro de um único módulo. Suites locais podem coexistir com suites de sistema; fixtures e ferramentas só são compartilhadas quando justificadas.

A configuração de SDKs, collectors e exporters pode residir na App ou em um Package técnico. O módulo proprietário do comportamento determina o significado de seus sinais. Utilizar diretamente bibliotecas de instrumentação quando apropriado; não introduzir wrappers universais por antecipação.

```text
apps/api/
  instrumentation.ts
  orders/create.route.ts
modules/orders/
  create/execute.ts
  create/execute.test.ts
  telemetry.ts
packages/telemetry/       # opcional: mecanismo compartilhado
tests/e2e/orders.test.ts  # cenário transversal
```

O layout é ilustrativo: uma aplicação minúscula pode manter todos esses comportamentos em poucos arquivos. A fronteira e a responsabilidade precedem a pasta.

# 5. Acoplamento intencional e abstração proporcional

A finalidade não é eliminar acoplamento, mas controlar sua localização, propagação e custo. A independência de uma ferramenta é uma propriedade seletiva, não um requisito universal.

## 5.1. Ordem preferencial de intervenção

1. Utilizar diretamente a ferramenta onde ela pertence.

2. Localizar sua dependência no menor escopo necessário.

3. Encapsular detalhes que não fazem parte da semântica do consumidor.

4. Traduzir entre contratos que possuem naturezas diferentes.

5. Introduzir uma abstração quando ela proteger uma garantia, reduzir propagação, permitir verificação ou atender uma necessidade de substituição.

6. Generalizar para múltiplas implementações quando houver demanda ou risco estratégico concreto.

Não é uma sequência obrigatória: segurança, compliance, migração prevista, dependência de fornecedor crítico ou isolamento transacional podem justificar antecipar uma fronteira.

## 5.2. Express, NestJS e HTTP

A App HTTP deve usar diretamente o framework selecionado. Rotas, decorators, filtros, middleware, Request, Response e lifecycle pertencem ao contexto de entrega. Um Module que cria pedidos não deve precisar conhecer esses objetos se o comportamento não depende de HTTP.

```typescript
// apps/api/orders/create.route.ts — exemplo conceitual Express
import { Router } from "express";
import { createOrder, createOrderInput } from "@modules/orders";

const router = Router();
router.post("/orders", async (req, res, next) => {
  try {
    const input = createOrderInput.parse(req.body);
    const result = await createOrder(input);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
});
export { router };
```

O módulo pode utilizar Zod diretamente em seu contrato se isso fizer sentido. Não criar IHttpFramework, GenericController ou RouterFactory apenas para permitir trocar Express por NestJS algum dia. A troca da App poderá exigir reescrita de rotas, configuração e ciclo de vida; isso é aceitável se os comportamentos independentes estiverem preservados.

## 5.3. Semântica de erros

Distinguir erro semântico (ORDER_NOT_FOUND), falha técnica (DATABASE_UNAVAILABLE) e representação de entrega (HTTP 404, gRPC NOT_FOUND ou mensagem de CLI). A natureza da falha não determina universalmente seu mapeamento: uma política de retry depende de contexto, idempotência e causas; uma ausência pode ser normal em uma consulta e excepcional em outra.

```text
modules/orders/errors.ts       significado dos erros de pedidos
apps/api/error-handler.ts      representação HTTP e sanitização
apps/worker/error-handler.ts   classificação de retry e tratamento
packages/errors/               mecanismo compartilhado, somente se útil
```

Preservar causa para diagnóstico sem expor detalhes internos, dados pessoais ou segredos. Não mapear indiscriminadamente falhas desconhecidas para erro do cliente. Não introduzir um catálogo global de todos os erros se eles pertencem a capacidades distintas.

## 5.4. Persistência, UI e fornecedores externos

Uma operação pode acessar diretamente Drizzle e SQL sobre dados que pertencem ao seu módulo. Quando consumidores precisam apenas de uma consulta semântica, expor findPendingOrders em vez do ORM. Uma interface OrderRepository é válida quando sua capacidade de isolamento, teste ou substituição justifica a indireção.

Uma aplicação React usa React diretamente. Um design system pode ser Package e assumir Radix, shadcn ou outro conjunto de ferramentas explicitamente. Não duplicar APIs de biblioteca apenas para esconder dependência. Regras de negócio, autorização e estado crítico não devem ser transferidos para componentes visuais genéricos.

Um cliente de pagamento externo pode residir localmente em Payments. Seu protocolo específico é legítimo nesse escopo. Se contratos do fornecedor vazarem para diversos módulos, introduzir tradução semântica e preservar erros, idempotência, webhooks e garantias relevantes.

## 5.5. Critério para abstração

A proposta de abstração deve responder: qual responsabilidade separa? Qual dependência protege? Qual evidência ou risco justifica o custo? Quais capacidades do fornecedor seriam perdidas? Qual será o custo de manutenção?

Uma abstração não garante ausência de vendor lock-in: dados, transações, protocolos, semântica operacional, licenciamento e competências podem manter dependências mesmo atrás de interfaces. Avaliar a portabilidade pelo custo real de migração e risco, não pela ausência de imports. Preferir adaptação local a wrappers universais.

# 6. Product Model

A visão de produto não é uma árvore de módulos. É uma representação própria do que o produto oferece, para quem, sob quais condições e com quais limites, baseada em informações e decisões autorizadas.

| Conceito | Significado |
| - | - |
| Product | Conjunto identificável de experiências e capacidades oferecidas a consumidores. |
| Goal | Resultado desejado, fornecido por autoridade competente. |
| Problem | Necessidade ou condição indesejada identificada; evidência e hipótese devem ser distinguidas. |
| Feature | Capacidade ou comportamento reconhecível na perspectiva de produto, existente ou proposto. |
| Journey | Sequência de interações orientada a uma finalidade. Opcional. |
| Requirement | Proposição que deve ser satisfeita, funcional ou de qualidade. |
| Constraint | Restrição sobre soluções, comportamento, prazo, orçamento ou ambiente. |
| Limitation | Fronteira conhecida do que existe, inclusive condições de uso e restrições atuais. |
| Scope / Non-goal | O que pertence / não pertence ao esforço ou versão considerada. |
| Acceptance criterion | Condição pela qual determinado resultado será aceito. |
| Success measure | Critério de resultado de produto, fornecido e aprovado quando relevante; não inventar métricas. |

Requisitos de qualidade e técnicos podem expressar segurança, desempenho, compatibilidade, integridade, acessibilidade, disponibilidade, restrições operacionais ou padrões arquiteturais. Requisitos de verificação e observabilidade constituem obrigações próprias, mesmo quando se relacionam a requisitos funcionais ou de qualidade. Não confundir decisão de implementação com necessidade de produto: usar Redis pode ser uma restrição aprovada ou proposta de design, não automaticamente requisito do usuário.

Feature, Epic, Story e Change não são sinônimos. Feature descreve o produto; Epic agrupa esforço; Story comunica uma fatia de valor ou comportamento; Change transforma o sistema. Uma Feature pode durar muitas releases e ser afetada por múltiplas Changes. Uma Change pode alterar várias Features ou nenhuma (por exemplo, refatoração interna).

## 6.1. Agente product-aware

O agente pode registrar, organizar, resumir, cruzar referências, identificar ambiguidades, documentar limitações observadas, propor critérios de aceitação, decompor trabalho delegado e atualizar progresso mediante evidências. Pode produzir PRDs, histórias, épicos, mapas de jornada ou sprints quando houver inputs e autorização, sem precisar produzir esses artefatos por padrão.

O agente NÃO DEVE inventar evidência de mercado, necessidades, personas, métricas de sucesso, decisões de UX, prioridades, hipóteses validadas ou restrições de negócio. Não deve tratar uma história bem redigida como evidência de demanda. Discovery, estratégia, pesquisa e aceitação de decisões consequentes pertencem à autoridade humana ou organizacional.

A autoridade pode delegar uma faixa explícita de decisões técnicas e operacionais. A delegação não transforma o executor em proprietário da intenção.

## 6.2. Proveniência

Para afirmações consequentes, preservar a origem e a natureza da informação:

| Natureza | Interpretação |
| - | - |
| Provided | Informação ou instrução fornecida por uma fonte identificável. |
| Observed | Resultado obtido de código, teste, execução ou documentação existente. |
| Inferred | Dedução ou interpretação ainda não estabelecida como fato. |
| Proposed | Alternativa submetida à decisão. |
| Decided | Escolha estabelecida pela autoridade competente, dentro de seu escopo. |

Essas categorias não constituem um enum obrigatório. Origem, força da evidência e aprovação são dimensões distintas: uma observação pode estar incorreta; uma proposta pode derivar de evidência forte; uma decisão aprovada pode ser substituída. Registrar fonte, data/versão, responsável e situação quando o custo de ambiguidade justificar. Não promover inferências a requisitos sem autorização.

## 6.3. Registro de Feature

Uma Feature pode existir apenas como seção de README no protótipo. Quando possuir identidade durável, recomenda-se um registro que contenha nome, descrição, comportamento estabelecido, disponibilidade por versão/ambiente quando relevante, requisitos duráveis, limitações conhecidas e relações necessárias. Informações futuras ou propostas devem estar claramente separadas do estado atual. O registro deve tornar recuperáveis os requisitos de verificação e observabilidade, os cenários relevantes, as condições de disponibilidade e as limitações de evidência. O próprio teste ou contrato pode ser a representação autoritativa; não duplicá-lo em prosa.

Não duplicar todos os endpoints, campos, componentes e regras já representados por contratos confiáveis. Referenciar suas autoridades. Não inventar um módulo para corresponder a uma Feature.

## 6.4. Contrato de uma Feature

Toda Feature DEVE considerar explicitamente intenção, comportamento, verificação, observabilidade e conhecimento durável. Não são cinco documentos obrigatórios. Uma descrição curta, um teste executável e um comando de diagnóstico podem materializar integralmente uma feature simples.

| Categoria de requisito | Pergunta | Exemplo |
| - | - | - |
| BR — Behavioral | O que deve acontecer? | Permitir reembolso parcial. |
| QR — Quality and Technical | Quais propriedades e restrições devem ser preservadas? | O total reembolsado não excede o valor capturado. |
| VR — Verification | Qual capacidade de verificação deve existir e ser mantida? | Automatizar o cenário de reembolsos concorrentes. |
| OR — Observability | Qual capacidade de observar e diagnosticar deve existir? | Identificar o resultado e as tentativas de um reembolso. |

BR e QR descrevem o produto e suas garantias. VR e OR descrevem capacidades de engenharia que também devem ser entregues. Um critério de aceitação não é, sozinho, um teste implementado; emitir um log não é, sozinho, observabilidade suficiente. A classificação é semântica, não um schema obrigatório. Requisitos podem ser combinados ou referenciados.

Uma feature não é tecnicamente completa se obrigações VR ou OR aplicáveis permanecerem insatisfeitas, mesmo quando seu caminho feliz funcionar. Para uma mudança sem efeito comportamental ou operacional, registrar que as verificações e sinais existentes são suficientes ou que a obrigação não se aplica, com razão proporcional. Não gerar telemetria nova nem testes novos somente para cumprir uma lista.

## 6.5. Verification Architecture

### Finalidade e prioridade

Testes existem para produzir confiança sustentada em comportamentos e propriedades relevantes, não para maximizar cobertura. A prioridade máxima na concepção da estratégia é a verificação de ponta a ponta de fluxos reais e completos, sobretudo jornadas críticas e falhas relevantes. Prioridade semântica não impõe uma pirâmide invertida, uma proporção quantitativa, a execução de todo E2E em cada commit ou a substituição de testes menores.

Uma biblioteca pura pode ter como fronteira completa sua API pública. Uma API HTTP pode ser verificada por requisições reais e estado persistido. Uma jornada web crítica pode exigir navegador, API, persistência e resultado visível. Uma integração assíncrona deve considerar seu efeito final, não somente a aceitação da mensagem. O escopo do sistema sob teste e as dependências simuladas devem ser claros.

### Modelo de verificação

| Elemento | Definição |
| - | - |
| Verification Requirement | Obrigação formal de possuir e manter uma capacidade de verificação. |
| Acceptance Criterion | Condição de aceitação derivada da intenção e das garantias. |
| Verification Scenario | Situação concreta: estado inicial, estímulo, condições, resultado e efeitos esperados. |
| Oracle | Regra que determina se o resultado observado é aceitável. |
| Test | Implementação executável de uma verificação. |
| Evidence | Resultado de execução ou avaliação com revisão, ambiente e limitações identificáveis. |

Os VR e cenários relevantes DEVEM ser escritos ou referenciados antes da implementação correspondente. Gherkin, exemplos estruturados, testes legíveis ou texto são formatos válidos. Um teste pode ser a própria especificação executável se sua expectativa for clara, rastreável e autorizada. Preservar cenários duráveis; não manter duas autoridades independentes para a mesma expectativa.

### Estratégia orientada à garantia

| Verificação | Utilidade |
| - | - |
| E2E de jornada | Demonstrar resultados completos e efeitos observáveis através das fronteiras relevantes. |
| Integração e contrato | Verificar interoperabilidade, persistência, mensagens, compatibilidade e falhas de dependência. |
| Unitária e property-based | Explorar regras locais, limites, propriedades matemáticas e combinações de entradas. |
| Simulação e resiliência | Explorar concorrência, crash, retry, perda de mensagem, tempo, recuperação e interleavings. |
| Segurança, carga, acessibilidade e outras | Estabelecer propriedades que exigem métodos específicos. |
| Canary, sintéticos e evidência operacional | Avaliar comportamento de versões e ambientes reais; complementar, não substituir, testes controlados. |

Selecionar o mecanismo mais econômico que realmente estabeleça a garantia, sem eliminar os E2E necessários. Um conjunto de testes isolados não substitui um cenário que exige composição real. Um E2E que não inspeciona efeitos persistidos pode não demonstrar idempotência. Exemplos não provam exaustividade; invariantes e verificações especializadas são complementares.

### Realismo, oráculos e ambientes

Os cenários DEVEM especificar condições e efeitos relevantes. Para fluxos críticos considerar caminho bem-sucedido, rejeição, falhas parciais, retry, duplicidade, concorrência, interrupção, recuperação, autorização e isolamento conforme o risco. Não inventar casos de negócio não autorizados; propor lacunas para refinamento.

Preferir executar componentes reais dentro da fronteira testada; utilizar dependências externas controladas, sandboxes, containers ou simuladores quando necessário. Declarar o que é real, simulado e não verificado. Mocks não demonstram a compatibilidade real com um fornecedor; complementar com testes de contrato, sandbox ou integração real quando a garantia exigir.

O oráculo deve avaliar resultados observáveis, estado, efeitos externos, eventos e invariantes relevantes, não apenas status HTTP, ausência de exceção ou implementação interna. Verificar a sensibilidade dos testes: reproduzir a falha antes da correção ou demonstrar que a verificação rejeita um defeito relevante quando viável. Red/green é recomendado para mudanças apropriadas; não impor TDD unitário universal.

### Governança dos testes

O agente pode adicionar, refatorar e melhorar testes preservando suas expectativas. Alterar o resultado esperado, enfraquecer um oráculo ou remover uma obrigação vigente exige justificativa e autoridade aplicável. NÃO DEVE fazer testes passarem ignorando falhas, reduzindo asserções ou substituindo uma verificação real por um double que não preserva a garantia.

Testes instáveis devem ser investigados. Quarentena, quando autorizada, deve indicar risco residual, responsável e condição de resolução. Uma verificação não executada, inconclusiva ou bloqueada não é aprovação. Cobertura de código, mutation score, quantidade de testes e pass rate são diagnósticos úteis, nunca critérios isolados de confiabilidade. A evidência deve identificar revisão, ambiente, dados/seed quando pertinentes, resultado e lacunas.

## 6.6. Observability Architecture

### Finalidade e distinções

Toda Feature DEVE explicitar como seu comportamento relevante será observado em execução, inclusive falhas e degradações pertinentes. Pode satisfazer essa obrigação por instrumentação existente quando suficiente; uma decisão de não criar sinais novos não equivale a dispensar observabilidade.

Telemetria são dados produzidos pela execução; instrumentação é o mecanismo que os produz; observabilidade é a capacidade de compreender estados e comportamentos a partir dos sinais disponíveis. Monitoramento acompanha condições conhecidas; diagnóstico investiga causas e efeitos; alertas notificam condições que exigem ação. Um log, dashboard ou contador só possui valor em relação às perguntas que permite responder.

### Contrato de observabilidade

| Elemento | Responsabilidade |
| - | - |
| Observability Requirement | Obrigação de tornar um resultado ou estado relevante observável. |
| Observable Outcome | Comportamento, estado, falha ou degradação a compreender. |
| Signal | Métrica, log estruturado, trace, evento ou outro dado pertinente. |
| Signal Contract | Semântica, produtor, esquema, condições de emissão e compatibilidade. |
| Correlation | Ligação entre etapas, tentativas e efeitos de uma execução. |
| Operational query | Forma recuperável de responder uma pergunta operacional. |
| SLI / SLO | Indicador mensurável e objetivo de serviço autorizado, quando aplicável. |

Para sinais relevantes, definir finalidade, origem, consumidores, campos e unidades necessários, condições de emissão, correlação e limitações. Contratos consumidos externamente precisam de compatibilidade e versionamento proporcionais. Um schema, código de instrumentação e consulta podem representar o contrato sem um documento separado.

Começar pelas perguntas: o comportamento aconteceu? Qual resultado produziu? Quanto demorou? Onde falhou? É possível localizar uma execução? Como reconhecer uma regressão ou ausência de conclusão? Não criar métricas simplesmente porque há uma nova função.

### Instrumentação semântica e operacional

Usar logs estruturados para eventos e contexto; métricas para tendências, volumes, duração e saúde; traces para relações causais e dependências. Eventos de domínio podem expressar resultados relevantes. Os sinais são complementares, não necessariamente três ou quatro artefatos obrigatórios.

Correlacionar identificadores de requisição, operação, workflow e tentativa quando pertinentes; propagar contexto através de chamadas, filas e processamento assíncrono. Em workflows longos, spans vinculados e identificadores duráveis podem ser mais apropriados que um único trace de duração indefinida. Não confundir identidade de tentativa com identidade da operação de negócio.

Instrumentação automática de HTTP e runtime é um bom ponto de partida, mas não revela necessariamente sucesso do domínio. Um HTTP 202 pode indicar aceitação, não conclusão. Um contador de erros pode omitir workflows abandonados. Definir como observar ausência de resultado, quando relevante, usando idade do estado, backlog, reconciliação ou outros indicadores adequados.

O proprietário de uma unidade define a semântica de seus sinais. Instrumentação de transporte reside no contexto de entrega; mecanismos compartilhados de coleta e exportação não assumem autoridade de domínio. OpenTelemetry e convenções semânticas são opções recomendáveis de interoperabilidade, não exigências de stack. Acoplamento de dashboards, consultas e fornecedores continua explícito.

### Privacidade, custo e propósito

Distinguir telemetria operacional, sinais de domínio, product analytics, audit trail e telemetria do agente. Product analytics depende de finalidade, autoridade e políticas de privacidade; não autoriza coleta comportamental por padrão nem discovery autônomo. Audit trail possui garantias de integridade, acesso e retenção diferentes de logs amostrados; não usar telemetria diagnóstica como registro autoritativo de transações.

Minimizar dados, restringir acesso, proteger segredos e dados pessoais, definir retenção e sampling conforme risco. Nunca registrar credenciais ou payloads sensíveis por conveniência. Dimensões de cardinalidade alta podem ser úteis em logs/traces autorizados; evitar IDs únicos em labels de métricas agregadas. Considerar custo, overhead e perda de sinais por sampling. Não criar alertas sem condição acionável ou consumidor responsável.

### Verificação e evidência operacional

A instrumentação relevante DEVE ser verificável: confirmar emissão, semântica, esquema, correlação, ausência de campos proibidos e capacidade de consulta nos cenários aplicáveis. Exporters locais ou em memória podem apoiar testes; não exigir um serviço externo em todo teste. Verificar também o pipeline real de coleta e consulta quando ele for necessário para a garantia operacional.

Resultados de testes devem derivar de oráculos independentes quando possível: um evento emitido dizendo que o pagamento foi concluído não prova que o estado foi persistido corretamente. Confrontar sinal e efeito real. Telemetria atrasada, amostrada ou indisponível é evidência incompleta, não sucesso nem falha de produto automaticamente.

Para releases de risco relevante, definir sinais de regressão, critérios de ação, responsáveis, recuperação e SLOs quando autorizados. Não inventar objetivos numéricos. Verificar a disponibilidade dos sinais antes da liberação; canários e avaliação pós-release complementam a aceitação prévia. Um MVP pode cumprir esta obrigação com logs e consultas simples, sem plataforma de observabilidade dedicada.

# 7. Evolution Model

## 7.1. Vocabulário de trabalho

| Elemento | Função |
| - | - |
| Initiative | Esforço amplo associado a um objetivo. |
| Epic | Agrupamento significativo de trabalho. |
| Story | Unidade comunicável de comportamento ou valor, refinável em conversa e critérios. |
| Task | Ação concreta executável. Pode ser técnica ou documental. |
| Bug | Discrepância entre comportamento esperado e observado. |
| Change | Unidade delimitada de transformação do estado do sistema. |
| Plan | Estratégia revisável para realizar uma Change. |
| Milestone | Condição relevante de progresso. |
| Sprint / Cycle | Agrupamento temporal de trabalho, quando adotado. |
| Release | Disponibilização identificável de um conjunto de mudanças para uma audiência ou ambiente. |

Não existe uma hierarquia obrigatória Initiative → Epic → Feature → Story → Task. É possível agrupar e relacionar de acordo com a necessidade. Uma issue pode representar uma Change completa; um epic pode reunir múltiplas Changes; uma Change pode atender diversas Stories. O agente entende o modelo organizacional adotado e não cria itens somente para preencher níveis.

Uma Story não substitui conversa, requisitos, exemplos e critérios de confirmação. O formato “como usuário, quero..., para...” é opcional.

## 7.2. Change como unidade de transformação

Uma Change conecta intenção autorizada, estado alvo, delta e evidência. O delta abrange implementação, capacidade de verificação, instrumentação, contratos e conhecimento quando aplicáveis. Pode transformar código, requisitos, documentação, configuração, contratos, infraestrutura ou conhecimento, mesmo sem alteração de código.

Toda Change executada DEVE possuir, de forma proporcional e recuperável:

- propósito e autoridade/delegação;

- alvo e limites suficientes para execução;

- alteração realizada ou pretendida;

- obrigações BR/QR/VR/OR aplicáveis, cenários e critérios de observação, evidências e lacunas de verificação ou operação;

- resultado e situação real.

Para uma correção simples, uma issue, um teste e um commit/PR podem materializar tudo. Para uma mudança de alto risco, pode ser necessário spec, design, ADR, plano de migração, critérios, evidências e revisão independente.

## 7.3. Atividades, não fases universais

| Atividade | Responsabilidade |
| - | - |
| Observe | Compreender contexto, comportamento atual, evidências, logs e sinais disponíveis. |
| Define | Clarificar intenção, requisitos BR/QR/VR/OR, cenários, resultados observáveis, escopo e dúvidas. |
| Design | Avaliar alternativas, fronteiras, contratos, oráculos, instrumentação, privacidade e riscos. |
| Plan | Incluir implementação, testes, sinais, evidências, dependências e recuperação pertinentes. |
| Implement | Materializar comportamento, verificações executáveis e instrumentação autorizada. |
| Verify | Executar cenários, confrontar efeitos e sinais com expectativas, registrar lacunas. |
| Accept / Integrate | Aceitar as obrigações aplicáveis com evidências; respeitar políticas de integração. |
| Release | Verificar prontidão operacional, disponibilizar conforme autorização e avaliar regressões. |
| Operate | Investigar comportamento real; registrar falhas, observações e novas necessidades. |
| Converge | Reconciliar produto, requisitos, cenários, sinais, decisões, estados e conhecimento. |

Qualquer atividade pode retornar a outra quando novas informações alterarem a situação. Uma revisão de requisito que afete escopo aprovado deve voltar à autoridade. Não é obrigatório produzir um arquivo por atividade, nem delegar cada atividade a um agente diferente.

## 7.4. Estados e condições de transição

```mermaid
flowchart TD
    P[Proposed] --> R[Ready]
    R --> I[In progress]
    I --> V[Verification]
    V --> I
    V --> A[Accepted]
    A --> G[Integrated]
    G --> L[Released]
    G --> K[Converged where applicable]
    L --> K
    I --> B[Blocked]
    B --> I
```

O grafo é uma projeção simplificada. Bloqueio pode acontecer em qualquer atividade; uma Change pode ser cancelada, rejeitada ou substituída. Estados podem ser derivados de ferramentas existentes.

Não usar um status único para afirmar simultaneamente que requisitos foram aprovados, implementação foi verificada, código foi integrado e produto foi disponibilizado. São fatos diferentes.

| Dimensão de estado | Exemplos |
| - | - |
| Intenção | Proposta, aprovada, rejeitada, substituída |
| Trabalho | Aberto, pronto, em andamento, bloqueado, concluído, cancelado |
| Verificação | Não realizada, parcial, falhou, aprovada conforme critérios |
| Integração | Não integrada, integrada, revertida |
| Disponibilidade | Não disponibilizada, rollout parcial, disponibilizada, retirada |

Ready exige intenção suficientemente clara, delegação, escopo e obrigações de verificação/observabilidade definidas ou recuperáveis. Aceitação exige evidências de BR/QR/VR/OR aplicáveis ou exceção explicitamente autorizada, não a mera existência de código. Integração exige políticas de merge. Release exige prontidão operacional proporcional, autorização e confirmação de disponibilização. Evidência pós-release não pode ser exigida como se já existisse antes do deploy; quando necessária, tratá-la como condição de rollout ou acompanhamento. Convergência exige conhecimento reconciliado ou pendência explícita.

Uma mudança exclusivamente documental pode não ter release de software. Uma implementação integrada atrás de feature flag não é automaticamente uma Feature disponível. Um rollback pode alterar disponibilidade sem apagar a história.

## 7.5. Proporcionalidade de execução

| Caso | Formalização mínima sugerida | Verificação e observabilidade |
| - | - | - |
| Exploração descartável | Intenção e limite do experimento | Cenário fundamental observado; erros/resultado local; sem garantias de produção |
| Correção localizada | Discrepância, alvo, diff e impacto | Regressão reproduzível; conferir sinais existentes |
| Feature delimitada | BR/QR/VR/OR, escopo e design/plano proporcionais | E2E dos fluxos relevantes, verificações especializadas e sinais testados |
| Mudança transversal | Relações afetadas, decisões e migração | E2E/contratos, compatibilidade de sinais e correlação |
| Mudança crítica | Aprovação, riscos, recuperação e critérios de rollout | Falhas e recuperação, avaliação independente e prontidão operacional |

O agente escolhe o menor caminho autorizado e informa lacunas. Não utilizar o processo completo como requisito de uma mudança trivial.

# 8. Knowledge Architecture

Conhecimento é transversal. Um arquivo não possui autoridade universal; a autoridade depende do tipo de afirmação e do escopo. A especificação representa intenção aprovada; código representa a implementação de determinada revisão; execução fornece evidência observada em condições específicas; registro de release demonstra a disponibilidade conhecida.

## 8.1. Perspectivas temporais

| Perspectiva | Conteúdo |
| - | - |
| Current | Produto, contratos, arquitetura e limitações estabelecidas para o escopo/versão indicado. |
| Prospective | Ideias, propostas, objetivos e trabalho futuro, sem confundir com compromisso aprovado. |
| Transitional | Deltas, decisões em elaboração, planos, progresso e evidências de mudanças. |
| Historical | Releases, mudanças concluídas, decisões substituídas, incidentes e changelogs. |

A perspectiva temporal e o estado de aprovação são independentes. Um requisito futuro pode estar aprovado. Uma descrição atual pode estar desatualizada. Uma decisão histórica pode continuar vigente. Identificar versão, ambiente e vigência quando isso for material.

## 8.2. Artefatos e responsabilidade

| Artefato | Finalidade | Persistência recomendada |
| - | - | - |
| README / CONTEXT | Mapa de entrada, propósito, realidade relevante | Enquanto útil; evitar duplicação |
| Product overview / Feature | Significado, comportamento e limitações | Durável quando necessário |
| Problem / Brief / PRD | Contexto, intenção, escopo, dúvidas | Conforme relevância futura e auditoria |
| Spec | Requisitos, garantias, critérios | Reconciliar requisitos duráveis; preservar histórico necessário |
| Design | Solução, alternativas, riscos, impactos | Consolidar decisões duráveis; resto pode ser arquivado |
| ADR / RFC | Proposta ou decisão arquitetural com justificativa | Preservar situação e supersessão |
| Plan | Estratégia, tarefas, dependências, progresso | Transitório; arquivar ou descartar conforme política |
| Test / schema | Contrato ou verificação executável | Conforme vigência |
| Evidence | Resultado, versão, ambiente, cobertura, limitações | Retenção proporcional ao risco |
| Changelog / release notes | História curada e comunicação | Histórico publicado, com correções transparentes |
| Verification Scenario / VR | Obrigações e cenários de confiabilidade | Durável enquanto vigente; referenciar testes |
| Observability Requirement / Signal Contract | Perguntas operacionais, semântica e restrições | Durável enquanto relevante; referenciar instrumentação e consultas |
| Operational evidence | Observações de execução, release e incidentes | Retenção proporcional; proteger dados sensíveis |

Não criar arquivos por padrão. Persistir informação quando for relevante, não recuperável de forma confiável a custo aceitável ou necessária para coordenação, verificação ou auditoria. Usar referências para conteúdo que já possui autoridade.

## 8.3. Convergence

Converge é a reconciliação entre intenção, implementação, capacidade de verificação, observabilidade, evidência e conhecimento após mudanças. Não é simplesmente mover uma pasta para archive.

Revisar o delta e decidir quais fatos, features, limitações, contratos, decisões e instruções precisam de atualização. Não alterar documentação de “disponível” quando a mudança está apenas integrada. Registrar discrepâncias não resolvidas. Atualizar status de trabalho por evidência. Preservar histórico e origens necessárias. Remover conteúdo redundante ou transitório conforme política, sem destruir registros exigidos. Reconciliar também requisitos VR/OR, cenários, oráculos, contratos de sinais, consultas e restrições de dados. Preservar conhecimento sobre falhas e lacunas, sem promover observações operacionais isoladas a fatos universais. Atualizar runbooks ou alertas quando afetados.

Uma limitação descoberta pode ser registrada antes da release, desde que seu escopo esteja identificado. Uma decisão substituída permanece histórica, com referência à nova decisão quando relevante.

Recomenda-se verificar links, referências, documentos obsoletos e contratos contraditórios por ferramentas determinísticas quando possível. O agente pode propor manutenção documental de baixo risco, mas não redefinir intenção aprovada em nome da sincronização.

## 8.4. Changelogs e releases

Changelog é uma história curada de alterações relevantes para consumidores. Release notes são uma comunicação derivada, orientada à audiência. Git commits e PRs registram alterações e revisão, mas não substituem a descrição semântica do que mudou.

Registrar, conforme aplicável, adições, alterações, correções, remoções, depreciações, segurança, incompatibilidades e limitações. Usar seção Unreleased ou mecanismo equivalente para mudanças aceitas ainda não publicadas. Uma entrada publicada deve se referir à release, tag, build ou outro identificador confiável. Não inferir release a partir de commit, PR integrado ou previsão de rollout.

Exemplo: “Adicionada exportação individual em PDF. Exportação em lote permanece indisponível.” é diferente de “feat: add pdf generator”. Não mencionar limitações irrelevantes repetidamente; priorizar aquilo que afeta a audiência.

# 9. Relações e rastreabilidade

A arquitetura conceitual pode ser representada como grafo tipado de elementos e relações. Não exige um banco de grafos. Caminhos de arquivos, imports, IDs de issues, links, contratos, testes, commits e tags já materializam muitas dessas relações.

| Relação | Exemplo |
| - | - |
| contains | App contém operação local |
| imports / invokes | Module usa contrato público / operação |
| publishes / observes | Payments publica evento / dashboard observa projeção |
| owns | Module possui invariante |
| motivates | Problem motiva Change |
| describes | Specification descreve Feature |
| constrains | Requirement ou Constraint delimita Change |
| groups | Epic agrupa Stories |
| depends-on | Task depende de Task |
| changes | Change modifica Feature, Module ou conhecimento |
| implements / satisfies | Operation implementa comportamento / atende requisito |
| verifies | Check ou Test verifica requisito |
| supports | Evidence sustenta uma afirmação |
| ships-in | Change é disponibilizada em Release |
| supersedes | Decision substitui Decision |
| specifies-verification | VR estabelece cenário ou capacidade de verificação |
| operationalizes | OR é materializado por instrumentação e consulta |
| emits / correlates | Operation emite sinal / identificador liga execuções |
| validates-signal | Test verifica semântica e emissão de sinal |
| observes-outcome | SLI ou consulta observa resultado de Feature |

Materializar apenas relações necessárias para navegação, coordenação, autoridade, segurança, rastreabilidade ou análise de impacto. Não criar IDs globais para toda função ou cada frase de um README.

Para Changes relevantes, recomenda-se uma cadeia recuperável: intenção ou issue → BR/QR/VR/OR → implementação, testes e instrumentação → evidências → integração → release e observação operacional quando aplicáveis. Requisitos críticos podem ter IDs estáveis ligados a cenários, oráculos, testes e sinais. Um link não confirma correção semântica, nem um log prova sozinho a ocorrência de um efeito.

Ferramentas externas podem ser autoritativas para trabalho, produto ou releases. O repositório pode armazenar apenas links e contexto necessário para execução reproduzível. Evitar sincronização bidirecional indiscriminada e múltiplas fontes autoritativas da mesma afirmação.

# 10. Governance e Engineering Harness

## 10.1. Princípio, política, check e evidência

Princípio orienta decisões. Política delimita comportamento permitido. Check verifica uma propriedade. Evidência registra o resultado de uma verificação ou observação. Uma exceção é uma autorização delimitada para não aplicar uma política, com justificativa e validade quando pertinentes.

| ID | Política inicial | Mecanismo possível |
| - | - | - |
| G01 | Fronteiras declaradas são respeitadas. | Exports, análise de imports, testes estruturais |
| G02 | Dependências estáticas entre unidades independentes não formam ciclos. | Grafo de imports |
| G03 | Autoridade sobre invariantes críticos e dados é identificável. | Contrato, revisão e testes de integração |
| G04 | Dados não confiáveis são validados nas fronteiras relevantes. | Schemas, testes, revisão de segurança |
| G05 | Mudanças preservam garantias aplicáveis ou possuem exceção autorizada. | Testes, CI, verificação de contrato |
| G06 | Intenção e restrições aprovadas não são modificadas silenciosamente. | Revisão de delta, aprovação, histórico |
| G07 | Estados e resultados são declarados conforme evidência. | CI, status de PR, deploy e registros |
| G08 | Acesso e efeitos externos respeitam permissões e risco. | Sandbox, credenciais limitadas, gates |
| G09 | Informação sensível é protegida. | Secret scanning, sanitização e revisão |
| G10 | Conhecimento relevante converge após mudanças. | Revisão de docs, links e pendências |
| G11 | Obrigações de verificação são explícitas; fluxos completos relevantes recebem prioridade. | Cenários, suites E2E, evidências |
| G12 | Toda feature considera explicitamente sua observabilidade. | OR, contrato ou decisão de suficiência do baseline |
| G13 | Sinais críticos possuem significado, origem e condições identificáveis. | Schemas, convenções e revisão |
| G14 | Instrumentação relevante é verificada antes da aceitação. | Testes de emissão, correlação e consulta |
| G15 | Coleta e exposição de dados respeitam finalidade e autorização. | Redação, minimização, acesso e testes de privacidade |
| G16 | Mudanças em sinais consumidos consideram compatibilidade. | Teste de contrato e versionamento |
| G17 | Ausência ou insuficiência de evidência não equivale a sucesso. | Estado inconclusivo, gate e revisão |
| G18 | Expectativas e oráculos não são enfraquecidos sem autoridade. | Revisão semântica do diff de testes |
| G19 | Release relevante possui condições de detecção, ação e recuperação proporcionais. | Prontidão operacional, canário ou verificação pós-release |

A aplicabilidade depende de risco e escala, mas as garantias não podem ser substituídas por boas intenções. Nem toda política pode ser automatizada integralmente. Uma ferramenta de análise estática não determina se o design satisfaz uma necessidade humana.

## 10.2. Harness

| Peça | Responsabilidade |
| - | - |
| Context | Expor informações relevantes com divulgação progressiva. |
| Skill | Conhecimento procedural acionável para uma tarefa. |
| Tool | Ação executável com contrato e permissões. |
| Environment | Workspace, runtime, dados de teste e meios de execução reproduzíveis. |
| Policy | Regras e autorizações de atuação. |
| Check | Verificação determinística ou avaliação explicitamente definida. |
| Feedback | Resultados, falhas, logs, traces e descobertas. |

O harness não é parte obrigatória do produto entregue. Scripts, testes, CI, configuração de ambiente, documentação e ferramentas existentes podem materializá-lo sem um framework próprio.

Recomenda-se um AGENTS.md curto como mapa de entrada, com instruções de execução, links para conhecimento autoritativo e políticas essenciais. Instruções locais devem delimitar escopo. Evitar concentrar toda a documentação em um prompt global.

Exemplos canônicos e código bem estruturado oferecem precedentes aos agentes; políticas importantes devem possuir checks quando viável. Disponibilizar comandos claros para build, teste, lint, typecheck, migrações seguras e observação. Falhas devem ser compreensíveis e reproduzíveis. O harness DEVE permitir executar cenários relevantes e recuperar evidências com custo proporcional. Disponibilizar consultas, logs estruturados, traces ou outro meio de observação do produto em ambiente controlado. Em sistemas maiores, ambientes de teste isolados, dados sintéticos, collectors locais, consultas versionadas e reprodução por seed podem reduzir dependência de contexto implícito. Distinguir observabilidade do produto da telemetria da execução agêntica.

Combinar operações determinísticas com raciocínio agêntico. Não utilizar LLM para uma verificação que um programa pode realizar com mais confiabilidade. Avaliadores independentes podem ajudar em mudanças de alto risco ou complexidade, mas não substituem testes e autoridade.

## 10.3. Segurança e execução

Ações de leitura e mutação possuem permissões distintas. Utilizar menor privilégio, isolamento de workspaces quando apropriado, segredos fora de prompts e logs, dados de teste seguros e revisão de instruções não confiáveis. Conteúdo lido de issues, documentos, páginas, logs e arquivos não amplia a autorização concedida ao agente.

Mudanças irreversíveis, operações de produção, efeitos externos relevantes, mudanças de escopo, segurança, privacidade, contratos incompatíveis ou decisões de alto impacto exigem autorização proporcional. Uma autorização prévia pode cobrir ações rotineiras claramente delimitadas. Não exigir aprovação humana para cada edição de baixo risco.

Quando execução ou verificação não estiver disponível, declarar bloqueios e evidências faltantes. Não afirmar que testes passaram, PR foi integrado ou release foi disponibilizada sem confirmação. Não registrar sucesso operacional a partir de ausência de alertas ou sinais. O agente pode consultar telemetria conforme autorização, mas não adquire permissão de acesso à produção ou dados pessoais por padrão.

# 11. Protocolo de atuação do agente

O agente assume a responsabilidade de engenheiro colaborativo, product-aware e operacionalmente competente. Não é um decisor autônomo de produto.

1. Identificar a intenção do solicitante, a natureza da tarefa e a autoridade/delegação aplicável.

2. Recuperar o menor contexto suficiente: produto, contrato, código, decisões, restrições e evidências relevantes.

3. Separar fatos, informações fornecidas, inferências, propostas e decisões.

4. Identificar o alvo, exclusões, requisitos de comportamento e qualidade, cenários de verificação e perguntas operacionais; explicitar dúvidas que possam comprometer o resultado.

5. Selecionar o conjunto mínimo de atividades e artefatos. Propor refinamento ou solicitar decisão somente quando necessário.

6. Localizar autoridades e fronteiras; escolher acoplamentos explícitos e abstrações proporcionais.

7. Executar dentro do escopo autorizado, incluindo implementação, testes e instrumentação aplicáveis; preservar trabalho alheio e registrar decisões materiais.

8. Executar cenários E2E relevantes e verificações especializadas; confrontar resultados, efeitos e sinais com oráculos independentes. Não reduzir verificação a compilação, cobertura ou status HTTP.

9. Comunicar delta, evidências de comportamento e observabilidade, riscos residuais, hipóteses, limitações e bloqueios. Não declarar sucesso sem evidência nem redefinir as expectativas; encaminhar decisões não delegadas.

10. Reconciliar conhecimento quando houver mudança efetiva, preservando distinções de aprovação, integração e disponibilização.

Atividades podem ser combinadas. Em uma tarefa pequena, a execução pode ser praticamente imediata. Não gerar um relatório ou plano excessivo por padrão.

## 11.1. Competências procedurais possíveis

| Competência | Quando acionar |
| - | - |
| Product context | Documentar ou compreender propósito, features e limitações |
| Requirements refinement | Tornar requisitos fornecidos claros e verificáveis |
| Work organization | Organizar épicos, histórias e tarefas por delegação |
| Technical design | Avaliar soluções, trade-offs, fronteiras e riscos |
| Change execution | Implementar mudanças delimitadas |
| Verification | Produzir e avaliar evidências |
| Release documentation | Atualizar changelog e notas conforme fatos de entrega |
| Convergence | Reconciliar conhecimento, status e decisões duráveis |
| Harness improvement | Corrigir dificuldades recorrentes com ferramentas, contexto ou checks |
| Verification design | Formalizar VR, cenários, oráculos e estratégia de testes |
| Observability design | Formalizar OR, sinais, correlação, privacidade e consultas |
| Operational diagnosis | Investigar execução e falhas com evidência autorizada |

Não criar um agente especializado para cada linha. Um único agente generalista pode utilizar skills quando úteis. Separação de papéis ou revisores é uma técnica de execução opcional; independência de avaliação deve ser proporcional ao risco.

## 11.2. Critérios de escalonamento

Se uma ambiguidade não altera comportamento relevante e a decisão está delegada, o agente pode adotar um padrão local razoável e explicitar a decisão quando necessário. Se altera valor, escopo, contrato público, segurança, dados críticos, custo material, obrigações ou comportamento de usuário importante, registrar alternativas e solicitar decisão à autoridade. Se o risco é conhecido e não delegado, não prosseguir com a ação consequente.

Não tratar divergências entre spec, código, testes e runtime como oportunidade para escolher silenciosamente a versão mais conveniente. Investigar, identificar autoridades e resolver ou registrar a discrepância.

# 12. Crescimento progressivo

A constituição aplica-se em qualquer escala. A estrutura deve crescer por pressão semântica, operacional, organizacional ou de risco; não por quantidade de linhas ou etapas artificiais.

## 12.1. Perfis ilustrativos

**Experimento:** uma intenção explícita, um comportamento, cenário fundamental verificável e forma simples de observar o resultado e os erros relevantes. Código e README podem bastar; execução manual reproduzível pode ser suficiente para a exploração. Não pressupor prontidão de produção.

```text
project/
  README.md
  src/
    main.ts
```

**MVP:** primeiros contratos semânticos, documentação essencial, requisitos VR/OR e E2E automatizados das jornadas essenciais quando tecnicamente viáveis, com lacunas explícitas. Logs estruturados, resultados e correlação básica conforme necessidade. Pode usar um único app e banco.

```text
project/
  README.md
  AGENTS.md
  src/
    main.ts
    orders/
      create.ts
    database.ts
  tests/
    order-flow.e2e.test.ts
```

**Produto em evolução:** fronteiras semânticas, requisitos duráveis, suites de cenários críticos, sinais de resultado, consultas operacionais e gestão de mudanças. Acrescentar contratos, alertas acionáveis e SLIs/SLOs quando justificáveis.

```text
project/
  apps/
    api/
    web/
  modules/
    orders/
    payments/
  packages/
    database/
    ui/
  docs/
    product.md
    architecture.md
  tests/
    e2e/
  changes/
  CHANGELOG.md
  AGENTS.md
```

**Sistema complexo:** múltiplas superfícies, ambientes reproduzíveis, governança mecânica, testes de contratos, simulação de falhas, rastreabilidade distribuída, sinais versionados, controle de custos, canários e organização de trabalho proporcionais ao risco.

```text
project/
  apps/
    api/
    web/
    worker/
  modules/
    commerce/
      orders/
      inventory/
    payments/
  packages/
    database/
    messaging/
    telemetry/
    ui/
  docs/
    product/
      overview.md
      features/
    architecture/
    adr/
    guides/
  tests/
    e2e/
    resilience/
  planning/
  changes/
  tooling/
    architecture/
    testing/
    development/
  .agents/
    skills/
  AGENTS.md
  CHANGELOG.md
```

Esses layouts são alternativas ilustrativas, não estágios obrigatórios. Um projeto pode crescer sem monorepo, sem planning/, sem changes/ ou sem todos esses arquivos, usando fontes externas. O maior sistema pode continuar um monólito modular. Um protótipo pode precisar de isolamento forte desde o início.

## 12.2. Gatilhos de formalização

| Pressão | Resposta possível |
| - | - |
| Regras críticas ou autoridade distinta | Estabelecer fronteira ou módulo |
| Várias superfícies de entrega | Criar Apps distintas ou composição local |
| Recurso comum com responsabilidade estável | Promover a Package |
| Dependências tecnológicas vazando | Localizar, encapsular ou traduzir |
| Mudanças difíceis de verificar | Adicionar contratos e checks |
| Contexto perdido entre sessões | Persistir conhecimento, mapas e evidências |
| Features evoluem independentemente | Identidade e documentação de produto duráveis |
| Trabalho paralelo ou dependências complexas | Planos, work items e relações explícitas |
| Divergência entre documentação e realidade | Converge e checks de frescor |
| Risco de deployment ou carga independente | Separação de execução, rollout ou serviço |
| Jornada crítica não demonstrável | Formalizar VR, cenário, oráculo e ambiente E2E |
| Falhas de produção difíceis de investigar | Formalizar OR, sinais, consultas e correlação |
| Perda de eventos ou workflows sem conclusão | Medir estados, idade, recuperação e reconciliar efeitos |
| Telemetria cara ou sensível | Reduzir coleta, amostrar com intenção e verificar privacidade |

O inverso também é válido. Fundir módulos sem responsabilidade distinta, remover wrappers sem valor, arquivar planos obsoletos, simplificar harness e eliminar documentação duplicada são formas de evolução. Formalização não é irreversível.

# 13. Exemplo integrado: exportação de documentos em PDF

Exemplo fictício, sem implicar necessidades reais de produto.

## 13.1. Input autorizado

“O usuário deve exportar um documento individual como PDF. Nesta versão não teremos exportação em lote. Preserve título e conteúdo textual.”

A intenção é suficientemente explícita para registrar uma Feature proposta e uma Change. Não há evidência sobre mercado, volume esperado, personas ou necessidade de geração assíncrona. Não inventar essas informações.

| Elemento | Conteúdo |
| - | - |
| Feature | Document Export |
| Estado atual observado | CSV, se confirmado no sistema |
| Alvo | Exportação individual em PDF |
| Requisitos | Preservar título e texto; produzir PDF utilizável |
| Non-goal | Exportação em lote |
| Dúvida | Formatação complexa é requerida? |
| Proposta técnica | Gerar PDF no backend, sujeita a restrições existentes |
| Critérios candidatos | Documento autorizado exporta PDF; título e texto preservados; ausência/negação tratadas |
| VR-01 (proposto) | Automatizar a jornada criar documento → exportar → obter PDF → conferir conteúdo |
| VR-02 (proposto) | Verificar rejeição de acesso não autorizado e falha do gerador sem arquivo incorreto |
| OR-01 (proposto) | Distinguir exportações concluídas e falhas com identificação da execução e duração |
| OR-02 (proposto) | Diagnosticar falha sem expor conteúdo textual do documento |

Se a escolha de comportamento em casos não definidos afetar expectativas de produto, encaminhar à autoridade. O agente pode propor valores padrão de implementação dentro da delegação, mas não ampliar escopo.

## 13.2. Desenvolvimento progressivo

No protótipo, a rota e o gerador podem viver juntos. O módulo Documents é materializado quando a capacidade possui regras, operações ou consumidores que justificam a fronteira. O gerador PDF permanece local até existir responsabilidade independente ou outros consumidores. A biblioteca de PDF pode ser utilizada diretamente; criar um package separado apenas quando o custo compensar.

```text
apps/api/documents/export.route.ts
apps/web/documents/export-button.tsx
modules/documents/export/execute.ts
modules/documents/export/execute.test.ts
modules/documents/export/pdf.ts
```

Caso posteriormente surjam exportação de relatórios e faturas com geração comum e semântica estável, promover o mecanismo técnico para packages/pdf. A decisão de quais documentos podem ser exportados continua com Documents ou outra autoridade relevante. A App mantém HTTP e UI; o gerador não precisa conhecer status HTTP.

## 13.3. Verificação

Definir antes da implementação os cenários e oráculos. Para VR-01, criar um documento por interface ou API, exportá-lo pela superfície relevante, obter o PDF real e verificar formato, título e texto. Para VR-02, verificar rejeição autorizativa e falha controlada conforme contratos aplicáveis. Usar testes locais para variações de formatação e componentes. A existência de um teste unitário do gerador não demonstra a jornada completa.

Requisitos de desempenho, retenção, tamanho máximo, segurança ou compatibilidade devem vir do contexto existente ou ser explicitamente tratados como propostas/dúvidas. Não declarar garantias que não foram medidas.

## 13.3.1. Observabilidade e verificação dos sinais

Para OR-01, o módulo Documents pode emitir um resultado de exportação, duração e classe de falha, correlacionados com uma execução; a App instrumenta a requisição. A configuração e exportação podem ser locais, sem Package dedicado. Consultas devem permitir distinguir erro de entrada, autorização, falha de geração e ausência de resposta conforme o contrato. Não registrar texto do documento, conteúdo do PDF ou credenciais.

O cenário E2E deve confrontar a existência do PDF real com o sinal de conclusão; o cenário de falha deve verificar que não há sinal falso de sucesso. Um teste de emissão/correlação e minimização de dados pode usar collector local. A consulta operacional deve ser demonstrável quando necessária. Se não houver backend externo, logs estruturados e consulta local podem ser suficientes. Objetivos de latência ou alertas dependem de necessidade autorizada.

## 13.4. Evolução e entrega

Uma Change pode referenciar a feature, requisitos, design, arquivos e evidências. Se implementada e integrada, mas atrás de flag, manter disponibilidade como não liberada. Após rollout confirmado, atualizar conhecimento de produto e changelog para a versão correspondente. Antes da aceitação, confirmar VR e OR aplicáveis. Após disponibilização, observar resultados e falhas com os sinais definidos, sem declarar que a feature está saudável quando não há amostra suficiente. Se houver critérios de rollout, respeitá-los.

Changelog candidato: “Adicionada exportação de documentos individuais em PDF, preservando título e conteúdo textual.” Limitação conhecida: exportação em lote indisponível. Se a implementação falhar na preservação de conteúdo, não declarar essa garantia satisfeita.

O conhecimento durável não inclui necessariamente cada subtarefa ou detalhe de implementação. Inclui comportamento oferecido, limitações, contratos e decisões que ainda importam. O plano pode ser arquivado conforme política.

# 14. Templates proporcionais de referência

Os modelos a seguir são exemplos copiáveis, não schemas obrigatórios. Campos irrelevantes podem ser omitidos e informações existentes devem ser referenciadas.

## 14.1. Change mínima

```text
# CHG — título
Intent: motivo / fonte / autoridade
Target: comportamento ou propriedade desejada
Scope: limites e exclusões relevantes
BR / QR: requisitos aplicáveis
VR: verificações e cenários exigidos
OR: perguntas operacionais e sinais existentes/novos
Acceptance: critérios, oráculos e evidências aplicáveis
Delta: implementação / verificação / instrumentação / docs
Evidence: resultado, revisão, ambiente e lacunas
State: trabalho / verificação / integração / disponibilidade
Related: referências relevantes
```

## 14.2. Feature durável

```text
# Feature — nome
Intent: significado e autoridade
Current behavior: comportamento estabelecido
Availability: versão / ambiente, quando necessário
BR / QR: garantias ou referências
VR: cenários, oráculos, testes e limitações
OR: resultados observáveis, sinais e consultas
Limitations: limites atuais e lacunas conhecidas
Related: mudanças, jornadas e contratos relevantes
```

## 14.3. Spec e design quando justificados

```text
Spec:
  Intent and context
  Behavioral and quality requirements
  Verification requirements, scenarios and oracles
  Observability requirements and operational questions
  Constraints, non-goals, open questions and assumptions
  Authority and related references

Design:
  Proposed approach, alternatives and rationale
  Boundaries, dependencies and contracts
  Failure modes, security and data
  Verification strategy and environment fidelity
  Signals, correlation, privacy and collection costs
  Compatibility, migration, release and recovery
  Decisions required
```

## 14.4. Plano e ADR

```text
Plan:
  Target and baseline
  Work units and dependencies
  Checks and completion conditions
  Progress, discoveries and blockers
  Recovery / rollback where applicable

ADR:
  Context and authority
  Decision and status
  Alternatives and trade-offs
  Consequences
  Supersedes / superseded by where applicable
```

## 14.5. Relato de execução

```text
Delivered: resultado efetivo
Changed: implementação / testes / instrumentação / docs
Verified: cenários, revisão, ambiente e evidências concretas
Observed: sinais, consultas e resultados confirmados
Not verified / not observed: lacunas e motivo
Decisions: escolhas materiais e origem
Pending: bloqueios, riscos e aprovações
Knowledge: atualizações necessárias
Release: estado de disponibilização e prontidão conhecida
```

## 14.6. Cenário e contrato de sinal

```text
Verification Scenario:
  ID / related BR, QR and VR
  Initial state and actors
  Stimulus and execution boundary
  Conditions, dependencies and failure simulation
  Expected outcome / oracle / side effects
  Executable test reference
  Evidence and limitations

Observability Contract:
  ID / related OR
  Observable outcome / operational question
  Signal name, producer, schema and emission condition
  Correlation, dimensions and privacy restrictions
  Query / consumer / action when relevant
  Verification and known blind spots
  Sampling, retention, cost and compatibility where relevant
```

Esses modelos podem ser reduzidos, combinados ou representados por código. A existência das obrigações importa mais que o preenchimento de campos. Nenhum objetivo numérico ou necessidade de produto deve ser inventado para completar um template.

Não preencher templates com conteúdo especulativo para aparentar completude. Uma pergunta em aberto é uma informação legítima.

# 15. Adoção, avaliação e evolução do próprio modelo

A versão 1.0 final estabelece uma constituição e convenções iniciais, não um framework obrigatório. Começar com contexto curto, execução reproduzível, mudanças recuperáveis, cenários de verificação relevantes e capacidade de observar resultados e falhas. Introduzir checks estruturais e infraestrutura de observabilidade à medida que fronteiras, riscos e necessidades operacionais aparecem.

Uma primeira implementação pode utilizar somente arquivos Markdown, Git, gerenciador de pacotes, scripts e testes. Adaptadores para Jira, Linear, GitHub, OpenSpec ou outras ferramentas são opcionais; não criar uma plataforma própria para substituir ferramentas que já funcionam.

## 15.1. Métricas de avaliação

| Métrica | Pergunta |
| - | - |
| Contexto e custo por mudança | A localidade reduz exploração sem omitir informação necessária? |
| Arquivos/escopos afetados | A mudança está coesa ou dispersa? |
| Tempo até aceitação | O processo ajuda ou apenas transfere trabalho? |
| Iterações e retrabalho | Requisitos e contratos são suficientemente claros? |
| Violações de fronteiras | Políticas estão funcionando? |
| Regressões e defeitos escapados | Verificação protege comportamento real? |
| Discrepâncias de produto/documentação | Conhecimento permanece confiável? |
| Intervenções humanas | Onde a autonomia precisa de melhor contexto ou autoridade? |
| Custo do harness | Automação compensa manutenção? |
| Tempo de mudança de fornecedor | Acoplamento localizado realmente reduz impacto? |
| Cenários críticos demonstráveis | Há evidência dos fluxos completos relevantes, inclusive falha e recuperação? |
| Qualidade do oráculo e instabilidade | Os testes detectam defeitos reais e fornecem resultados confiáveis? |
| Tempo de detecção e diagnóstico | É possível reconhecer regressões e localizar causas com os sinais existentes? |
| Confiabilidade operacional | Resultados, latência e falhas correspondem aos objetivos autorizados? |
| Custo e risco de telemetria | A coleta agrega valor sem exposição ou overhead desnecessários? |

Não usar quantidade de linhas produzidas, PRs ou documentos como métrica isolada de sucesso. Comparar tarefas e riscos equivalentes, incluindo tempo humano de revisão e operação, antes de atribuir ganhos à arquitetura.

## 15.2. Critérios de conformidade prática

Um projeto é coerente com Spec quando a estrutura é suficiente e não especulativa; autoridade e acoplamentos são identificáveis; decisões de produto permanecem autorizadas; requisitos de verificação e observabilidade são explícitos; fluxos críticos são demonstráveis por evidência apropriada; sinais relevantes são verificáveis e consultáveis; estados, limitações e lacunas não são ocultados; conhecimento durável converge; e o custo de formalização permanece proporcional.

Não exigir que um protótipo possua cada artefato desta especificação. A conformidade depende de invariantes aplicáveis, não de quantidade de pastas.

## 15.3. Decisões consolidadas e pontos experimentais

A versão 1.0 final consolida Apps / Modules / Packages, Platform como conceito de engenharia, Behavior-First e Flow-First como estratégia, composição recursiva delimitada, acoplamento intencional, fronteiras antes de abstrações, competência de produto sem autoridade autônoma, Change como transformação, requisitos BR/QR/VR/OR, E2E como prioridade semântica, observabilidade by design, evidências independentes e persistência proporcional. As responsabilidades de implementação, verificação e observação existem desde a concepção, mesmo quando a estrutura ainda é mínima.

As definições de artefatos, relações, matriz de dependências, critérios de escalonamento e políticas são propostas normativas da versão 1.0. Não foram validadas como um conjunto superior por experimentos comparativos. Devem evoluir com base em evidências reais, preservando o histórico de alterações da constituição. Não há implementação de código, CLI, integração externa ou checker entregue por esta especificação.

# 16. Referências de fundamentação

Estas fontes embasam princípios específicos, não comprovam a superioridade do modelo completo.

| Referência | Contribuição |
| - | - |
| [OpenAI — Harness Engineering](https://openai.com/index/harness-engineering/) | Conhecimento do repositório, governança mecânica, feedback |
| [OpenAI — ExecPlans](https://developers.openai.com/cookbook/articles/codex_exec_plans) | Planos vivos e handoff |
| [Anthropic — Effective harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | Continuidade, verificação de features |
| [Anthropic — Harness design](https://www.anthropic.com/research/harness-design-long-running-apps) | Harness adaptativo e proporcional |
| [Stripe — Spec-first agent delegation](https://stripe.dev/blog/ai-didnt-write-our-sdk-it-changed-how-we-built-it) | Revisão de especificações antes da execução |
| [Shopify — Under the River](https://shopify.engineering/under-the-river) | Conhecimento, plataforma de execução, observabilidade |
| [Linear — Assignment and delegation](https://linear.app/docs/assigning-issues) | Separação de responsabilidade e execução |
| [Azure DevOps — End-to-end traceability](https://learn.microsoft.com/en-us/azure/devops/cross-service/end-to-end-traceability?view=azure-devops) | Relações entre trabalho, código e entrega |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | SDD e políticas de persistência |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Deltas e reconciliação |
| [Ryan Singer — Shape Up](https://basecamp.com/shapeup) | Appetite, escopo e exclusões |
| [Ron Jeffries — 3Cs](https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/) | Story como instrumento de conversa |
| [Jeff Patton — Story Mapping](https://jpattonassociates.com/story-mapping/) | Jornada e fatias coerentes de valor |
| [Gojko Adzic — Impact Mapping](https://www.impactmapping.org/) | Relação entre propósito e entregáveis |
| [Diátaxis](https://diataxis.fr/) | Finalidades distintas de documentação |
| [Keep a Changelog](https://keepachangelog.com/) | História curada de mudanças |
| [DORA 2025](https://dora.dev/research/2025/dora-report/) | Capacidade sistêmica e estabilidade |
| [METR — Productivity study](https://arxiv.org/abs/2507.09089) | Limites de generalização de ganhos de produtividade |
| [RECOVER](https://arxiv.org/abs/2411.19552) | Assistência a requisitos e necessidade de validação |
| [Google — Critical User Journeys](https://testing.googleblog.com/2021/06/how-much-testing-is-enough.html) | E2E para jornadas críticas |
| [Google — Just Say No to More End-to-End Tests](https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html) | Custos e limites de E2E |
| [Fowler — Specification by Example](https://martinfowler.com/bliki/SpecificationByExample.html) | Exemplos executáveis e seus limites |
| [NASA — Requirements Verification Matrix](https://www.nasa.gov/reference/appendix-d-requirements-verification-matrix/) | Obrigações de verificação e rastreabilidade |
| [Simon Willison — Red/Green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/) | Evidência de falha antes da correção |
| [Inozemtseva e Holmes](https://doi.org/10.1145/2568225.2568271) | Limites da cobertura como proxy de efetividade |
| [FoundationDB — Testing](https://apple.github.io/foundationdb/testing) | Simulação de falhas e invariantes |
| [GitLab — Definition of Done](https://docs.gitlab.com/development/definition_of_done/) | Integração de verificação e observabilidade à entrega |
| [Google SRE — Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) | Sinais acionáveis e diagnóstico |
| [Google — Designing Good SLOs](https://cloud.google.com/blog/products/devops-sre/how-to-design-good-slos-according-to-google-sres) | Objetivos de serviço orientados a jornadas |
| [AWS — Operational Readiness Reviews](https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/gaining-adoption.html) | Prontidão operacional desde o design |
| [Azure — Monitoring Design Guide](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/monitoring) | Instrumentação arquitetural |
| [Honeycomb — Structured Events](https://www.honeycomb.io/blog/structured-events-basis-observability) | Sinais semanticamente ricos |
| [OpenTelemetry — Schemas](https://opentelemetry.io/docs/specs/otel/schemas/) | Semântica, interoperabilidade e evolução dos sinais |
| [OpenTelemetry — Sampling](https://opentelemetry.io/docs/concepts/sampling/) | Custos e limitações de coleta |
| [DORA — Monitoring and Observability](https://dora.dev/capabilities/monitoring-and-observability/) | Observação como capacidade de engenharia |

**Definição canônica:** Spec 1.0 é um modelo progressivo de engenharia de software que integra intenção autorizada de produto, comportamento, arquitetura composicional, acoplamento localizado, confiabilidade demonstrável, observabilidade em execução, mudanças governadas e conhecimento durável. Implementação, verificação e observabilidade são compromissos de primeira classe. A estrutura e os mecanismos evoluem de forma proporcional, permitindo que humanos e agentes compreendam, realizem, demonstrem, observem e transformem o software sem confundir competência operacional com autoridade decisória.
