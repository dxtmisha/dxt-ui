import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'
import type { ImageComponentInclude } from '../Image'

import type { ModelEmits } from '../../types/modelTypes'
import type { SwatchEventData, SwatchSlotData, SwatchValue } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type SwatchComponents = IconComponentInclude & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type SwatchEmits = ModelEmits<SwatchValue> & {
  /** Emitted when the selected swatch value changes / Испускается при изменении выбранного варианта */
  change: [value: SwatchValue, data: SwatchEventData]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface SwatchExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current selected value / Возвращает текущее выбранное значение */
  getValue: () => SwatchValue
  /** Selects or toggles a swatch option by value / Выбирает или переключает вариант по значению */
  select: (value: string | number) => SwatchValue
  /** Clears the current selection / Сбрасывает текущий выбор */
  clear: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface SwatchSlots {
  /** Extra content appended to the root / Дополнительное содержимое в корне */
  default?(): any
  /** Custom group label slot / Пользовательский слот заголовка группы */
  label?(): any
  /** Custom swatch item content slot / Пользовательский слот содержимого варианта */
  item?(props: SwatchSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type SwatchClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  label: string
  selectedLabel: string
  list: string
  item: string
  swatch: string
  swatchSecondary: string
  image: string
  text: string
  check: string
  strike: string
  caption: string
  // :classes [!] System label / Системная метка
}
