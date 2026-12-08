import type { ElementOrWindow } from '@dxtmisha/functional-basic'

/**
 * Interface representing incoming properties of HeadroomInclude.
 *
 * Интерфейс, представляющий входящие свойства HeadroomInclude.
 */
export type HeadroomPropsInclude = {
  /** Target scrolling element or window / Элемент или окно для прокрутки */
  scrollElement?: ElementOrWindow | string
  /** Hide element on scroll down and reveal on scroll up / Скрывать элемент при прокрутке вниз и показывать при прокрутке вверх */
  disappears?: boolean
  /** Transform threshold in pixels for transformation calculations / Порог трансформации в пикселях */
  transformThreshold?: number
}

/**
 * Event payload interface for Headroom events.
 *
 * Интерфейс данных события Headroom.
 */
export type HeadroomEventItem = {
  /** Current scroll position in pixels / Текущая позиция прокрутки в пикселях */
  value: number
  /** Disappears top offset in pixels / Верхнее смещение скрытия в пикселях */
  disappearsValue: number
  /** Whether sticky state is active / Активно ли липкое состояние */
  isSticky: boolean
  /** Transform threshold in pixels / Порог трансформации в пикселях */
  transformThreshold: number
  /** Current transform offset in pixels / Текущее смещение трансформации в пикселях */
  transformValue: number
  /** Normalized transform progress from 0 to 1 / Нормализованный прогресс трансформации от 0 до 1 */
  transformPercent: number
  /** Scroll delta between previous and current positions / Разница прокрутки между предыдущей и текущей позициями */
  valueDifference: number
}

/**
 * Type describing headroom events.
 *
 * Тип, описывающий события headroom.
 */
export type HeadroomEmitsInclude = {
  /** Triggered when scroll container scrolls / Срабатывает при прокрутке контейнера */
  headroomScroll: [event: HeadroomEventItem]
  /** Triggered when sticky state changes / Срабатывает при изменении состояния прилипания */
  headroomSticky: [event: HeadroomEventItem]
}

/**
 * Interface representing exposed methods and properties of HeadroomInclude.
 *
 * Интерфейс, представляющий экспонируемые методы и свойства HeadroomInclude.
 */
export type HeadroomExposeInclude = {
  /** Returns whether sticky state is active / Возвращает, активно ли липкое состояние */
  isSticky: () => boolean
  /** Returns current headroom metrics snapshot / Возвращает текущий снимок метрик headroom */
  getValues: () => HeadroomEventItem
  /** Recalculates scroll metrics and updates DOM state / Пересчитывает метрики прокрутки и обновляет состояние DOM */
  update: () => void
}

/**
 * Element bounding metrics relative to the scroll container /
 * Метрики границ элемента относительно контейнера прокрутки
 */
export type HeadroomElementRect = {
  /** Element height in pixels / Высота элемента в пикселях */
  height: number
  /** Element top offset relative to scroll container in pixels / Верхнее смещение элемента относительно контейнера прокрутки в пикселях */
  top: number
}
