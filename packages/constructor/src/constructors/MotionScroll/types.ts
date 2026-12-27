import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmitsPage } from '../../types/modelTypes'
import type { ScrollbarComponentInclude } from '../Scrollbar'
import type { MotionScrollEvent, MotionScrollSlot } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MotionScrollComponents = ScrollbarComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MotionScrollEmits = ModelEmitsPage<number> & {
  /** Emitted when the top edge triggers a page decrement / Генерируется при срабатывании верхней границы */
  reachTop: [event: MotionScrollEvent]
  /** Emitted when the bottom edge triggers a page increment / Генерируется при срабатывании нижней границы */
  reachBottom: [event: MotionScrollEvent]
  /** Emitted whenever the active page changes / Генерируется при любом изменении активной страницы */
  pageChange: [event: MotionScrollEvent]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface MotionScrollExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the active page index / Возвращает активный индекс страницы */
  getPage(): number
  /** Updates the active page index clamped within bounds / Обновляет активный индекс страницы с учётом границ */
  setPage(page: number): void
  /** Scrolls the element matching data-motion-scroll-page into view / Прокручивает элемент с атрибутом data-motion-scroll-page в область видимости */
  scrollToPage(page: number): void
  /** Scrolls smoothly or immediately to the top edge / Прокручивает контейнер к верхнему краю */
  scrollToTop(): void
  /** Scrolls smoothly or immediately to the bottom edge / Прокручивает контейнер к нижнему краю */
  scrollToBottom(): void
  /** Checks whether the active page is at or below minPage / Проверяет, достигнута ли минимальная граница страниц */
  isAtMin(): boolean
  /** Checks whether the active page is at or above maxPage / Проверяет, достигнута ли максимальная граница страниц */
  isAtMax(): boolean
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MotionScrollSlots {
  /** Default scrollable content slot / Слот прокручиваемого содержимого по умолчанию */
  default?(props: MotionScrollSlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MotionScrollClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  content: string
  sentinelTop: string
  sentinelBottom: string
  // :classes [!] System label / Системная метка
}
