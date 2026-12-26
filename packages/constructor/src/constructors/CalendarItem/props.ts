import type { EnabledProps } from '../../types/enabledTypes'
import type { RipplePropsInclude } from '../Ripple'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { CalendarDateString, CalendarDayView } from './basicTypes'

/** CalendarItem design token properties / Свойства дизайн-токенов CalendarItem */
type CalendarItemPropsToken = {
  // :type [!] System label / Системная метка
  selected?: boolean
  today?: boolean
  rangeStart?: boolean
  rangeEnd?: boolean
  inRange?: boolean
  inHoverRange?: boolean
  hoverStart?: boolean
  hoverEnd?: boolean
  outside?: boolean
  hidden?: boolean
  edgeStart?: boolean
  edgeEnd?: boolean
  focused?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the CalendarItem component / Базовые свойства компонента CalendarItem */
export type CalendarItemPropsBasic = EnabledProps
  & RipplePropsInclude
  & SkeletonPropsInclude
  & {
    /** Canonical ISO date string (YYYY-MM-DD) / Каноническая строка даты ISO (YYYY-MM-DD) */
    value?: CalendarDateString
    /** Visible day label / Отображаемая подпись дня */
    label?: string | number
    /** Full localized date label for assistive technologies / Полная локализованная подпись даты для вспомогательных технологий */
    ariaLabel?: string
    /** Roving keyboard tabindex value / Значение roving tabindex для клавиатурной навигации */
    tabindex?: number
    /** Optional full day view object for custom slots / Необязательный полный объект представления дня для слотов */
    item?: CalendarDayView
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarItemProps = CalendarItemPropsBasic & CalendarItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarItem: CalendarItemProps = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
