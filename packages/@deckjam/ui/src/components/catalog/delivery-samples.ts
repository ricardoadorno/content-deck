import type { Delivery } from '#components/patterns/delivery-table'

export const featuredDelivery: Delivery = {
  id: 'HIN-18', title: 'Atlas de interfaces', team: 'Design de produto', stage: 'active', completed: 6, total: 10,
}

export const sampleDeliveries: Delivery[] = [
  { id: 'HIN-24', title: 'Biblioteca de pesquisa', team: 'Pesquisa', stage: 'review', completed: 7, total: 8 },
  featuredDelivery,
  { id: 'HIN-31', title: 'Guia de manutenção e governança de componentes', team: 'Infraestrutura', stage: 'planning', completed: 0, total: 5 },
  { id: 'HIN-09', title: 'Inventário de marca', team: 'Design de marca', stage: 'done', completed: 12, total: 12 },
  { id: 'HIN-27', title: 'Protótipos de onboarding', team: 'Design de produto', stage: 'active', completed: 3, total: 6 },
]
