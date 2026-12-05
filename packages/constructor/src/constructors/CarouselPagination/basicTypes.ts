import type { ConstrBind } from '@dxtmisha/functional'

import type { AriaList } from '../../types/ariaTypes'
import type { CarouselPaginationPropsBasic } from './props'

/**
 * Visible window boundaries for dynamic pagination bullets.
 *
 * Границы видимого окна для динамических буллетов пагинации.
 */
export type CarouselPaginationWindow = {
  /** Start index of the visible window (1-based) / Начальный индекс видимого окна (начиная с 1) */
  windowStart: number
  /** End index of the visible window (1-based) / Конечный индекс видимого окна (начиная с 1) */
  windowEnd: number
}

/**
 * Type describing the fraction binds.
 *
 * Тип, описывающий привязки для дроби.
 */
export type CarouselPaginationFractionBinds = AriaList & {
  /** Fraction container key / Ключ контейнера дроби */
  key?: string
  /** Fraction container class / Класс контейнера дроби */
  class?: string
}

/**
 * Type describing the progress bar binds.
 *
 * Тип, описывающий привязки для полосы прогресса.
 */
export type CarouselPaginationProgressBinds = AriaList & {
  /** Progress container key / Ключ контейнера прогресса */
  key?: string
  /** Progress container class / Класс контейнера прогресса */
  class?: string
}

/**
 * Dependency registration type for parent components.
 *
 * Тип регистрации зависимостей для родительских компонентов.
 */
export type CarouselPaginationComponentInclude = {
  /** CarouselPagination component configuration / Конфигурация компонента CarouselPagination */
  carouselPagination?: object
}

/**
 * Props for embedding CarouselPagination attributes inside another component.
 *
 * Свойства для внедрения атрибутов CarouselPagination внутри другого компонента.
 */
export type CarouselPaginationPropsInclude<
  CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic
> = {
  /** Bound attributes passed directly to CarouselPagination / Атрибуты, передаваемые напрямую в CarouselPagination */
  carouselPaginationAttrs?: ConstrBind<CarouselPagination>
}
