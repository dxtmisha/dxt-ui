import type { ModelPropsPage } from '../../types/modelTypes'
import type { ScrollbarPropsInclude } from '../Scrollbar'

/** MotionScroll design token properties / Свойства дизайн-токенов MotionScroll */
type MotionScrollPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MotionScroll component.
 *
 * Базовые свойства компонента MotionScroll.
 */
export type MotionScrollPropsBasic = ModelPropsPage<number>
  & ScrollbarPropsInclude
  & {
  /** Minimum allowed page index / Минимальный допустимый индекс страницы */
    minPage?: number
    /** Maximum allowed page index / Максимальный допустимый индекс страницы */
    maxPage?: number
    /** Number of pages shifted per edge trigger / Количество страниц смещения за одно срабатывание границы */
    step?: number
    /** IntersectionObserver rootMargin around the scroll container / Значение rootMargin наблюдателя относительно контейнера прокрутки */
    threshold?: string
    /** Preserves visual scroll offset when prepending content at the top edge / Сохраняет визуальную позицию скролла при добавлении элементов сверху */
    preserveScroll?: boolean
    /** Root HTML tag name / Имя корневого HTML-тега */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MotionScrollProps = MotionScrollPropsBasic & MotionScrollPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMotionScroll: MotionScrollProps = {
  step: 1,
  threshold: '128px 0px',
  preserveScroll: true,
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
