import type { ConstrClass } from '@dxtmisha/functional'
import type { WidgetComponentInclude } from '../Widget'
import type {
  WidgetGridChange,
  WidgetGridItem,
  WidgetGridSlotData
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type WidgetGridComponents = WidgetComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type WidgetGridEmits = {
  'update:list': [list: WidgetGridItem[]]
  'change': [data: WidgetGridChange]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface WidgetGridExpose {
  /** Moves a widget / Перемещает виджет */
  move(value: string, x: number, y?: number): boolean
  /** Changes the size of a widget / Изменяет размер виджета */
  resize(value: string, width: number, height: number): boolean
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface WidgetGridSlots {
  /** Static widgets, used without the list / Статичные виджеты, используются без списка */
  default?(props: any): any
  /** Content of a widget of the list / Содержимое виджета из списка */
  item?(props: WidgetGridSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type WidgetGridClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  widget: string
  placeholder: string
  status: string
  hint: string
  // :classes [!] System label / Системная метка
}
