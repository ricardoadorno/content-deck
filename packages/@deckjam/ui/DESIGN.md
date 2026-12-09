# Deck UI

## Identidade e intenção

Atlas of Choices é a linguagem visual do DeckJam. Deck UI traduz essa direção em tokens, componentes e padrões compartilhados. Em telas de trabalho, o canvas Warm Cloud e o texto Midnight Ink sustentam a leitura. Em aberturas e momentos de descoberta, a geometria dos estudos de marca ganha escala.

- **Quiet** para listas, formulários e sessões longas. Hierarquia por tipo, espaço e ação primária em índigo.
- **Active** para exploração e onboarding. Percursos, campos e cartas ajudam a distinguir opções reais. Jade pode sinalizar exploração e laranja pode marcar descoberta.
- **Expressive** para comunicação de marca. O painel do Atlas no workspace usa uma moldura Midnight Ink com trilhas abertas e um encontro em laranja.

## Fontes de verdade

- [Atlas of Choices](docs/guides/atlas-of-choices.md) define a direção visual e a paleta de marca. As [quatro pranchas](docs/ref/) são estudos de molduras abertas, curvas contínuas, junções ortogonais e redução a emblemas.
- [Tokens executáveis](src/styles/theme.css) e [CSS global](src/index.css) dão os valores semânticos e sua integração com Tailwind.
- [Catálogo](src/components/catalog/) e Storybook mostram combinações, estados e exemplos implementados.

## Cores e superfícies

- As famílias `indigo`, `jade`, `orange`, `ink` e `warm` têm 11 níveis de 50 a 950, do mais claro ao mais escuro. Use os níveis em estudos de composição, gráficos e derivações de tema com variáveis CSS como `var(--jade-300)`. A galeria de Fundamentos apresenta todos os níveis.
- Electric Indigo, Digital Jade e Electric Orange ocupam o nível 500 de suas escalas. Midnight Ink corresponde a `ink-900` e Warm Cloud a `warm-100`. Os aliases `brand-*` dão acesso às cores oficiais do Atlas.
- Electric Indigo sustenta ações primárias, links e foco no tema claro. No escuro, o índigo ganha luminosidade para manter a presença sobre superfícies Midnight Ink e Deep.
- Digital Jade e Electric Orange são cores de marca. Para texto pequeno sobre o jade e o laranja originais, use Midnight Ink. Para acentos discretos, use os pares `explore` e `discover`.
- Warm Cloud é o canvas claro e Pure identifica cartões. Popovers, diálogos e painéis usam Mist no tema claro e o tom 800 de Ink no escuro. Use `border` para separação decorativa e `input` para o limite de controles.
- Componentes usam pares semânticos como `primary` e `primary-foreground` para acompanhar a mudança de tema. Feedback tem pares próprios. Use nome ou ícone identificável junto ao estado.
- A suíte de acessibilidade verifica os pares funcionais em claro e escuro, com 4,5:1 para texto normal e 3:1 para foco, limites de controles e marcas gráficas quando aplicável. Valide a composição renderizada quando houver transparência ou sobreposição. [Contraste de texto](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Contraste não textual](https://www.w3.org/TR/WCAG22/#non-text-contrast)

## Tipografia

Bricolage Grotesque dá presença e variação de forma a títulos. Inter sustenta texto corrido, rótulos e controles. Ambas são fontes variáveis hospedadas com a aplicação e usam fallback do sistema.

- Títulos de abertura usam peso 700, entrelinha compacta e largura controlada. Títulos de seção e cartão usam as classes `type-heading` e `type-title`.
- Textos de leitura usam entrelinha fluida e largura de até aproximadamente 65 caracteres quando o layout permite. Metadados e rótulos usam termos curtos. Use algarismos tabulares em colunas numéricas.

## Geometria, ritmo e densidade

A unidade de espaço é 4 px. Formulários usam 8 px dentro de cada campo e 16 px entre campos. As descrições da lista de Projetos usam entrelinha de 24 px. A tabela de Entregas usa 4 px de margem interna vertical por célula e mantém a área do botão de detalhe. Os raios por papel são 8 px para controles, 12 px para cartões e 18 px para diálogos. Controles comuns têm 40 px de altura e os de maior presença, 44 px. Agrupamentos usam borda ou contraste de superfície. Sobreposições recebem sombra para separar planos.

A grafia de marca combina arcos, módulos ortogonais, círculos e losangos na mesma malha. Use a ornamentação em áreas com espaço para leitura e mantenha informação essencial em texto. Em telas estreitas, reorganize grupos e quebre nomes longos antes de reduzir a escala dos alvos.

### Laboratório visual

A rota `/laboratorio` usa a paleta tonal e os papéis semânticos resolvidos no tema ativo. A amostra permite variar família, peso, tamanho, entrelinha e margem interna em módulos de 4 px. O contraste AA é calculado com o limiar de 4,5:1 para texto normal e 3:1 para texto grande. As sugestões apresentam um tom por família, em ordem de contraste sobre o fundo escolhido. [WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

Leitura, Ação primária e Título editorial servem de ponto de partida. Combinações aprovadas podem ser salvas com nome no navegador. Presets guardam referências de tokens e opções tipográficas. Ao reaplicar uma combinação, considere o resultado recalculado para o tema ativo e valide o componente no contexto de uso.

## Iconografia e movimento

Use Lucide com traço uniforme e escala proporcionada ao componente. Em botões só com ícone, forneça nome acessível. Em controles com texto, marque o ícone complementar como decorativo. Transições curtas marcam alteração de estado e abertura de camadas. A preferência por movimento reduzido elimina a duração perceptível dessas transições.

## Composição e UX

- Dê prioridade à ação que conclui a tarefa. Em formulários, mantenha rótulo persistente, erro ao lado do campo e foco visível.
- Em listas, apresente busca e filtros juntos. Identifique a diferença entre primeiro acesso, filtros sem resultado, erro recuperável e carregamento.
- No primeiro acesso à lista, a carta na moldura acompanha o título e a ação de criação. A busca sem resultado tem ícone próprio para indicar que a coleção pode conter itens fora do filtro.
- Use texto e forma para distinguir estados. Conserve retorno de foco ao fechar um overlay e verifique a operação pelo teclado.

## Topologias do workspace

| Organização | Aplicação no Deck UI | Critério de uso |
| --- | --- | --- |
| Ramos de navegação | Projetos, Fundamentos, Catálogo e Laboratório são destinos diretos. Fundamentos apresenta os tokens, Catálogo abre o repertório pesquisável e Laboratório permite testar combinações. | Nomeie cada destino e destaque a localização atual. Use links nativos para navegação direta e retorno. |
| Lista linear · Quiet | A vista inicial de Projetos organiza cada item em uma linha com nome, descrição e status. Busca, filtro e ação de criação ficam juntos. | Priorize leitura e comparação quando os itens têm a mesma estrutura. |
| Campos por estado · Active | A vista Por status agrupa o mesmo conjunto de resultados em Planejado, Em andamento e Concluído. Campos empilham em espaços estreitos. | Use rótulos e ícones para identificar cada campo. A posição comunica o estado atual. |
| Convergência · Expressive | No painel do Atlas, duas trilhas se encontram em uma junção. Os links para Fundamentos e Catálogo ficam agrupados abaixo da composição. | Reserve os traços expressivos para a moldura. Rótulos e links dão acesso aos destinos. |

### Hipóteses para os produtos

| Produto | Topologia a validar | O que deve ficar legível |
| --- | --- | --- |
| Learning Deck | Trilha com retorno para prática e revisão | Etapa atual, progresso registrado e retomada da aprendizagem |
| Content Deck | Biblioteca pesquisável por coleções, com relações abertas sob demanda | Origem, versão, filtros e contexto do item |
| Roguelike Deck | Tabuleiro de posições para a partida e cartas para a escolha de repertório | Posição, movimentos válidos e consequências das regras |
| Agent Deck | Fluxo de ações com pontos de revisão e autorização | Operação proposta, permissão, efeito e resultado registrados |

Valide essas hipóteses nos fluxos de cada produto. Extraia para Deck UI as composições que demonstrem reuso transversal, incluindo o comportamento por teclado e em telas estreitas.

## Antipadrões

Botões laranja em toda a tela, texto branco pequeno sobre jade ou laranja, bordas decorativas como único limite de campo, placeholders no lugar de rótulos e sombras fortes em todos os cartões enfraquecem a hierarquia. Evite copiar o esquema de cor de uma campanha inteira para uma tela de trabalho.

## Decisões provisórias

O Atlas consolida paleta, papéis de marca e direção gráfica. A dupla tipográfica e os valores funcionais de feedback continuam em avaliação. O símbolo modular é uma assinatura experimental do catálogo. Revise densidade, tipografia e escala dos alvos com conteúdo representativo em cada produto.
