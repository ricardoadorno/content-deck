import type { ComponentType } from 'react'

export const catalogRoot = '/catalogo'

export const catalogCategories = [
  {
    id: 'acoes',
    name: 'Ações e navegação',
    description: 'Botões, abas, menus e divisórias.',
    entries: [
      { id: 'button', name: 'Button', description: 'Ações com diferentes níveis de ênfase, incluindo o estado desabilitado.' },
      { id: 'tabs', name: 'Tabs', description: 'Alterna entre painéis relacionados na mesma página.' },
      { id: 'dropdown-menu', name: 'Dropdown Menu', description: 'Menu contextual com preferência selecionável e navegação por teclado.' },
      { id: 'separator', name: 'Separator', description: 'Divide seções de conteúdo vizinhas.' },
    ],
  },
  {
    id: 'formularios',
    name: 'Formulários',
    description: 'Campos de entrada, seleção e preferências.',
    entries: [
      { id: 'field', name: 'Field', description: 'Combina rótulo, controle, ajuda e mensagem de erro.' },
      { id: 'label', name: 'Label', description: 'Associa um rótulo persistente ao controle e leva o foco ao clicar nele.' },
      { id: 'input', name: 'Input', description: 'Entrada de texto com exemplos editável e somente leitura.' },
      { id: 'textarea', name: 'Textarea', description: 'Entrada de múltiplas linhas para descrições e notas.' },
      { id: 'input-group', name: 'Input Group', description: 'Combina um campo de entrada e um elemento contextual na mesma superfície.' },
      { id: 'select', name: 'Select', description: 'Seleção de opções predefinidas em estados vazio, preenchido e desabilitado.' },
      { id: 'combobox', name: 'Combobox', description: 'Seleção pesquisável com lista de resultados e estado vazio.' },
      { id: 'checkbox', name: 'Checkbox', description: 'Marcado, desmarcado, indeterminado e desabilitado.' },
      { id: 'radio-group', name: 'Radio Group', description: 'Seleção exclusiva entre opções visíveis.' },
      { id: 'switch', name: 'Switch', description: 'Liga ou desliga uma preferência imediata.' },
      { id: 'slider', name: 'Slider', description: 'Ajusta um valor numérico por ponteiro ou teclado.' },
    ],
  },
  {
    id: 'dados',
    name: 'Dados',
    description: 'Superfícies, tabelas, indicadores e gráficos.',
    entries: [
      { id: 'card', name: 'Card', description: 'Superfície que agrupa cabeçalho, conteúdo e rodapé.' },
      { id: 'table', name: 'Table', description: 'Tabela com cabeçalhos identificáveis e valores alinhados por coluna.' },
      { id: 'progress', name: 'Progress', description: 'Indicador com rótulo e percentual de conclusão.' },
      { id: 'chart', name: 'Chart', description: 'Gráficos de barras e linha com tooltip e acesso aos valores em tabela.' },
    ],
  },
  {
    id: 'feedback',
    name: 'Feedback',
    description: 'Status, carregamento e notificações.',
    entries: [
      { id: 'alert', name: 'Alert', description: 'Mensagem contextual, com título, ícone e descrição.' },
      { id: 'badge', name: 'Badge', description: 'Indica estados e categorias com texto e cor semântica.' },
      { id: 'empty', name: 'Empty', description: 'Explica o que aparece em uma área ainda sem conteúdo.' },
      { id: 'skeleton', name: 'Skeleton', description: 'Reserva o espaço do conteúdo durante o carregamento.' },
      { id: 'toast', name: 'Toast', description: 'Notificação temporária com ação para fechar.' },
    ],
  },
  {
    id: 'dialogos',
    name: 'Diálogos e painéis',
    description: 'Camadas de detalhes e confirmação.',
    entries: [
      { id: 'dialog', name: 'Dialog', description: 'Abre uma janela modal e devolve o foco ao controle de origem.' },
      { id: 'alert-dialog', name: 'Alert Dialog', description: 'Pede confirmação antes de arquivar um espaço e permite desfazer.' },
      { id: 'sheet', name: 'Sheet', description: 'Abre detalhes em um painel lateral sobre a página atual.' },
    ],
  },
  {
    id: 'padroes',
    name: 'Padrões',
    description: 'Composições completas para fluxos de produto.',
    entries: [
      { id: 'preferencias', name: 'Preferências do espaço', description: 'Formulário com validação, edição e confirmação de salvamento.' },
      { id: 'cartoes-de-entregas', name: 'Cartões de entregas', description: 'Métricas de trabalho e progresso em cartões compostos.' },
      { id: 'tabela-de-entregas', name: 'Tabela de entregas', description: 'Busca, filtro, ordenação e detalhes com rolagem interna em telas estreitas.' },
      { id: 'atividade', name: 'Atividade semanal', description: 'Relatório visual de entregas criadas, concluídas e pendentes.' },
      { id: 'arquivamento', name: 'Arquivamento reversível', description: 'Fluxo de confirmação com opção de desfazer na notificação.' },
      { id: 'menu-do-espaco', name: 'Menu do espaço', description: 'Ação contextual para acompanhar a atividade do espaço.' },
      { id: 'notificacoes', name: 'Notificações temporárias', description: 'Mensagens de sucesso, informação, aviso e erro.' },
      { id: 'estados-de-lista', name: 'Estados de lista', description: 'Exemplos de carregamento, primeiro acesso, busca vazia e falha.' },
      { id: 'cabecalho-de-pagina', name: 'Cabeçalho de página', description: 'Título, contexto e ação principal da página.' },
      { id: 'busca-e-filtros', name: 'Busca e filtros', description: 'Pesquisa por texto combinada com um filtro por status.' },
      { id: 'acoes-do-formulario', name: 'Ações do formulário', description: 'Agrupamento de ação principal e secundária no final de um formulário.' },
      { id: 'projetos', name: 'Espaço de projetos', description: 'Playground completo com busca, filtros e criação de um projeto.' },
    ],
  },
] as const

export type CatalogCategory = (typeof catalogCategories)[number]
export type CatalogCategoryId = CatalogCategory['id']
export type CatalogEntry = CatalogCategory['entries'][number]

export type CategoryDemos<Id extends CatalogCategoryId> =
  Record<Extract<CatalogCategory, { id: Id }>['entries'][number]['id'], ComponentType>

export function catalogHref(category?: CatalogCategory, entry?: CatalogEntry) {
  if (!category) return catalogRoot
  const categoryPath = `${catalogRoot}/${category.id}`
  return entry ? `${categoryPath}/${entry.id}` : categoryPath
}
