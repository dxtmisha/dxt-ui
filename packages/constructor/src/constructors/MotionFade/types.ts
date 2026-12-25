import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmitsSelected } from '../../types/modelTypes'
import type { MotionFadeSelectedValue } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MotionFadeComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MotionFadeEmits
  = ModelEmitsSelected<MotionFadeSelectedValue>
    & {
      /** Event triggered at the start of animation / Событие начала анимации */
      start: [selected: MotionFadeSelectedValue]
      /** Event triggered at the end of animation / Событие завершения анимации */
      end: [selected: MotionFadeSelectedValue]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MotionFadeExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Goes to the previous slide / Переходит к предыдущему слайду */
  back(): void

  /** Goes to the next slide / Переходит к следующему слайду */
  next(): void

  /** Goes to the specified slide / Переходит к указанному слайду */
  to(selected: MotionFadeSelectedValue): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type MotionFadeSlots = {
  [K in string]?: (props: any) => any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MotionFadeClasses = {
  main: ConstrClass
  // :classes [!] System label / Системная метка
  slide: string
  // :classes [!] System label / Системная метка
}
