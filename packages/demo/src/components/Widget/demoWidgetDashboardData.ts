import type { WidgetGridItem } from '@dxtmisha/constructor/WidgetGrid'

/** Widget of the demo dashboard / Виджет демонстрационной панели */
export type DemoWidgetDashboardItem = WidgetGridItem & {
  /** Title of the card / Заголовок карточки */
  label: string
  /** Name of the icon / Название иконки */
  icon: string
}

/**
 * Returns the widgets of the demo dashboard.
 *
 * Возвращает виджеты демонстрационной панели.
 * @returns list of widgets / список виджетов
 */
export const toDemoDashboardList = (): DemoWidgetDashboardItem[] => {
  const wide = { sm: { width: 2 } }

  return [
    { value: 'revenue', label: 'Revenue', icon: 'payments' },
    { value: 'orders', label: 'Orders', icon: 'shopping_cart' },
    { value: 'visitors', label: 'Visitors', icon: 'group' },
    { value: 'rating', label: 'Rating', icon: 'star' },
    { value: 'sales', label: 'Sales by month', icon: 'bar_chart', height: 2, adaptive: wide },
    { value: 'traffic', label: 'Traffic sources', icon: 'pie_chart', height: 2, adaptive: wide },
    { value: 'goal', label: 'Monthly goal', icon: 'flag', height: 2 },
    { value: 'storage', label: 'Storage', icon: 'cloud', adaptive: wide },
    { value: 'team', label: 'Team', icon: 'diversity_3', height: 2 },
    { value: 'balance', label: 'Best offer', icon: 'local_offer', adaptive: wide }
  ]
}

/**
 * Returns the name of the icon of a dashboard widget.
 *
 * Возвращает название иконки виджета панели.
 * @param value identifier of the widget / идентификатор виджета
 * @returns name of the icon / название иконки
 */
export const getDemoDashboardIcon = (value: string): string | undefined => toDemoDashboardList()
  .find(item => item.value === value)?.icon

/** Number cards with a trend / Карточки с числом и динамикой */
export const demoDashboardNumbers: Record<string, {
  value: number
  currency?: string
  trend: string
  isUp: boolean
  variant: 'area' | 'bar' | 'line'
  data: number[]
}> = {
  revenue: {
    value: 48250,
    currency: 'USD',
    trend: '+12.5% this month',
    isUp: true,
    variant: 'area',
    data: [18, 22, 21, 28, 26, 34, 39, 48]
  },
  orders: {
    value: 1284,
    trend: '+8.1% this week',
    isUp: true,
    variant: 'bar',
    data: [12, 18, 9, 22, 17, 26, 21, 30]
  },
  visitors: {
    value: 23910,
    trend: '-3.2% this week',
    isUp: false,
    variant: 'line',
    data: [40, 38, 42, 35, 33, 36, 30, 28]
  }
}

export const demoDashboardSales = [
  { label: 'Jul', value: 32 },
  { label: 'Aug', value: 41 },
  { label: 'Sep', value: 37 },
  { label: 'Oct', value: 52 },
  { label: 'Nov', value: 47 },
  { label: 'Dec', value: 64 }
]

export const demoDashboardTraffic = [
  { label: 'Search', value: 46, palette: 'indigo' },
  { label: 'Direct', value: 28, palette: 'emerald' },
  { label: 'Social', value: 17, palette: 'amber' },
  { label: 'Other', value: 9, palette: 'rose' }
]

export const demoDashboardStorage = [
  { label: 'Photos', value: 72, palette: 'indigo' },
  { label: 'Documents', value: 38, palette: 'emerald' }
] as const

export const demoDashboardTeam = [
  { name: 'Anna Lee', role: 'Design' },
  { name: 'Minh Tran', role: 'Frontend' },
  { name: 'Ivan Petrov', role: 'Backend' },
  { name: 'Sara Kim', role: 'Product' }
]
