import type { ConstrClass } from '@dxtmisha/functional'

import type { MapScaleBarResult } from '../../types/mapTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlScaleComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlScaleEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlScaleExpose {
  /** Returns current computed scale bar metrics / Возвращает текущие вычисленные метрики линейки масштаба */
  getScale: () => MapScaleBarResult
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlScaleSlots {
  /** Custom scale bar label content / Пользовательское содержимое подписи масштаба */
  default?(props: MapScaleBarResult): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlScaleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  bar: string
  label: string
  // :classes [!] System label / Системная метка
}
