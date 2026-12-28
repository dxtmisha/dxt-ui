import type { ConstrClass } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChartBulletSimpleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChartBulletSimpleEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChartBulletSimpleExpose {}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChartBulletSimpleSlots {
  /** Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния */
  empty?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChartBulletSimpleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  header: string
  label: string
  values: string
  value: string
  targetValue: string
  track: string
  range: string
  bar: string
  target: string
  empty: string
  emptyTrack: string
  emptyTarget: string
  emptyLabel: string
  // :classes [!] System label / Системная метка
}
