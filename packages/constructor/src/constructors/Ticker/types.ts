import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { TickerItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TickerComponents = ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TickerEmits = {
  /** A news item is clicked / Нажата новость */
  click: [event: MouseEvent, item: TickerItem]
  /** The movement is stopped or resumed / Движение остановлено или продолжено */
  'update:paused': [paused: boolean]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TickerExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TickerSlots {
  /** Replaces the label / Заменяет метку */
  label?(props: Record<string, never>): any
  /** Replaces the text of a news item / Заменяет текст новости */
  item?(props: TickerItem): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TickerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  label: string
  viewport: string
  track: string
  list: string
  item: string
  link: string
  button: string
  // :classes [!] System label / Системная метка
}
