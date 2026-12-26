import type { ConstrBind } from '@dxtmisha/functional'

import type { MotionScrollProps } from './props'
import type { MotionScrollExpose } from './types'

/** Direction of infinite scroll page transition / Направление перехода страницы бесконечного скролла */
export type MotionScrollDirection = 'previous' | 'next'

/** Payload emitted when the active scroll page shifts / Данные события смены активной страницы скролла */
export type MotionScrollEvent = {
  /** New active page index / Новый активный индекс страницы */
  page: number
  /** Previous active page index / Предыдущий активный индекс страницы */
  previousPage: number
  /** Direction of the scroll transition / Направление перехода при скролле */
  direction: MotionScrollDirection
}

/** Scoped slot payload passed to default slot content / Данные слота по умолчанию */
export type MotionScrollSlot = {
  /** Active page index / Активный индекс страницы */
  page: number
  /** Whether the minimum page boundary is reached / Достигнута ли минимальная граница страниц */
  isAtMin: boolean
  /** Whether the maximum page boundary is reached / Достигнута ли максимальная граница страниц */
  isAtMax: boolean
  /** Scrolls the container to the given page marker / Прокручивает контейнер к маркеру указанной страницы */
  scrollToPage(page: number): void
}

/** Component map for including MotionScroll / Карта компонентов для подключения MotionScroll */
export type MotionScrollComponentInclude = {
  /** MotionScroll component configuration / Конфигурация компонента MotionScroll */
  motionScroll?: object
}

/** Events forwarded by MotionScrollInclude / События, пробрасываемые через MotionScrollInclude */
export type MotionScrollEmitsInclude = {
  /** Emitted when the active page changes / Генерируется при смене активной страницы */
  pageChange: [event: MotionScrollEvent]
  /** Emitted when reaching the top boundary / Генерируется при достижении верхней границы */
  reachTop: [event: MotionScrollEvent]
  /** Emitted when reaching the bottom boundary / Генерируется при достижении нижней границы */
  reachBottom: [event: MotionScrollEvent]
}

/** Exposed API returned by MotionScrollInclude / Экспортируемое API, возвращаемое MotionScrollInclude */
export interface MotionScrollExposeInclude extends MotionScrollExpose {
  /** Returns the underlying MotionScroll component instance / Возвращает экземпляр компонента MotionScroll */
  getMotionScrollElement(): ConstrBind<MotionScrollExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded MotionScroll component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент MotionScroll.
 * @template MotionScroll MotionScroll props contract / контракт свойств MotionScroll
 */
export type MotionScrollPropsInclude<MotionScroll extends MotionScrollProps = MotionScrollProps> = {
  /** Additional attributes forwarded to MotionScroll / Дополнительные атрибуты, передаваемые в MotionScroll */
  motionScrollAttrs?: ConstrBind<MotionScroll>
}
