import type { ConstrBind } from '@dxtmisha/functional'

import type { CarouselMultiplePropsBasic } from './props'

/**
 * Step mode for CarouselMultiple navigation:
 * - positive number: advances by up to that many slides (auto-capped to visible slides)
 * - `'page'`: advances by a full visible batch (e.g., 4 visible: 1 -> 5)
 * - `'overlap'`: advances so the last visible slide becomes the first (e.g., 4 visible: 1 -> 4)
 *
 * Режим шага навигации для CarouselMultiple:
 * - положительное число: прокрутка на указанное количество слайдов (не больше видимых)
 * - `'page'`: прокрутка сразу на следующую партию (например, при 4 видимых: 1 -> 5)
 * - `'overlap'`: прокрутка так, чтобы последний видимый стал первым (например, при 4 видимых: 1 -> 4)
 */
export type CarouselMultipleStep = number | 'page' | 'overlap'

/**
 * Interface for connecting the CarouselMultiple component.
 *
 * Интерфейс для подключения компонента CarouselMultiple.
 */
export type CarouselMultipleComponentInclude = {
  /** CarouselMultiple component configuration / Конфигурация компонента CarouselMultiple */
  carouselMultiple?: object
}

/**
 * Props for embedding CarouselMultiple attributes inside another component.
 *
 * Свойства для внедрения атрибутов CarouselMultiple внутри другого компонента.
 */
export type CarouselMultiplePropsInclude<
  CarouselMultiple extends CarouselMultiplePropsBasic = CarouselMultiplePropsBasic
> = {
  /** Bound attributes passed directly to CarouselMultiple / Атрибуты, передаваемые напрямую в CarouselMultiple */
  carouselMultipleAttrs?: ConstrBind<CarouselMultiple>
}
