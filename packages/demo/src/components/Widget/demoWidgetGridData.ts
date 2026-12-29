import type { WidgetGridItem } from '@dxtmisha/constructor/WidgetGrid'

/** Widgets which have every option of an item / Виджеты со всеми параметрами элемента */
export const toDemoFullList = (): WidgetGridItem[] => [
  { value: 'plain', label: 'Plain', x: 0, y: 0, width: 2 },
  { value: 'limits', label: 'Width 2–4, height 1–3', x: 2, y: 0, width: 3, minWidth: 2, maxWidth: 4, minHeight: 1, maxHeight: 3 },
  { value: 'pinned', label: 'Static', x: 6, y: 0, width: 2, static: true },
  { value: 'noMove', label: 'No move', x: 0, y: 1, width: 3, noMove: true },
  { value: 'noResize', label: 'No resize', x: 3, y: 1, width: 3, noResize: true },
  { value: 'locked', label: 'No move, no resize', x: 6, y: 2, width: 3, noMove: true, noResize: true },
  { value: 'adaptive', label: 'Own md and lg', x: 0, y: 3, width: 4, adaptive: { md: { width: 3, height: 2 }, lg: { x: 2, width: 6 } } },
  { value: 'wide', label: 'Width 20', y: 5, width: 20 }
]

/** Small set for the matrices / Небольшой набор для матриц */
export const toDemoSmallList = (): WidgetGridItem[] => [
  { value: 'a', label: 'A', x: 0, y: 0, width: 2 },
  { value: 'b', label: 'B', x: 2, y: 0, width: 2 },
  { value: 's', label: 'Static', x: 3, y: 1, static: true },
  { value: 'c', label: 'C', x: 0, y: 3, width: 3 }
]

/** Places of the widgets as text / Места виджетов текстом */
export const toDemoPlaces = (list: WidgetGridItem[]): string => list
  .map(item => [
    `${item.value}:${item.x ?? '-'},${item.y ?? '-'} ${item.width ?? 1}x${item.height ?? 1}`,
    item.adaptive ? JSON.stringify(item.adaptive) : ''
  ].join(' ').trim())
  .join(' | ')
