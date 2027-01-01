import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ImageComponentInclude } from '../Image'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type FigureComponents = ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type FigureEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface FigureExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface FigureSlots {
  /** Replaces the image: video, chart or another content / Заменяет изображение: видео, график или другое содержимое */
  default?(props: Record<string, never>): any
  /** Replaces the caption / Заменяет подпись */
  caption?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type FigureClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  media: string
  image: string
  caption: string
  text: string
  source: string
  // :classes [!] System label / Системная метка
}
