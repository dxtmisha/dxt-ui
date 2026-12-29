import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { RatingPropsBasic } from './props'

/** Fill state of a star / Состояние заполнения звезды */
export type RatingStarState = 'full' | 'half' | 'empty'

/** One star of the rating / Одна звезда рейтинга */
export type RatingStar = {
  /** Zero-based index / Индекс, начиная с 0 */
  index: number
  /** Fill state / Состояние заполнения */
  state: RatingStarState
  /** Exact fill from 0 to 1 / Точное заполнение от 0 до 1 */
  fill: number
}

/** Data passed to the Rating slots / Данные, передаваемые в слоты Rating */
export type RatingSlotData = {
  /** Rating value / Значение рейтинга */
  value: number
  /** Number of stars / Количество звёзд */
  max: number
  /** Number of reviews / Количество отзывов */
  count?: NumberOrString
}

/** Component map for including the Rating component / Карта компонентов для подключения компонента Rating */
export type RatingComponentInclude = {
  /** Rating component configuration / Конфигурация компонента Rating */
  rating?: object
}

/** Props used to include and configure the Rating component / Свойства для подключения компонента Rating */
export type RatingPropsInclude<
  Rating extends RatingPropsBasic = RatingPropsBasic
> = {
  /** Rating value / Значение рейтинга */
  rating?: NumberOrString
  /** Number of reviews / Количество отзывов */
  ratingCount?: NumberOrString
  /** Additional attributes for Rating / Дополнительные атрибуты для Rating */
  ratingAttrs?: ConstrBind<Rating>
}
