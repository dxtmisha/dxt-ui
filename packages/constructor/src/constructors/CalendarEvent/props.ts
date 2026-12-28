import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { IconPropsBasic, IconPropsInclude } from '../Icon'
import type { RipplePropsInclude } from '../Ripple'
import type { CalendarEventTag } from './basicTypes'

/** CalendarEvent design token properties / Свойства дизайн-токенов CalendarEvent */
type CalendarEventPropsToken = {
  // :type [!] System label / Системная метка
  allDay?: boolean
  card?: boolean
  continuedStart?: boolean
  continuedEnd?: boolean
  compact?: boolean
  selected?: boolean
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarEvent component.
 *
 * Базовые свойства компонента CalendarEvent.
 */
export type CalendarEventPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = AriaLabelPropsInclude
  & DescriptionProps
  & EnabledProps
  & IconPropsInclude<Icon>
  & LabelProps
  & RipplePropsInclude
  & {
    /** Optional formatted time label (e.g. '09:30' or '09:30 – 10:30') / Необязательная отформатированная подпись времени */
    time?: string
    /** Displays a leading color dot when no icon is provided / Отображает цветную точку-индикатор при отсутствии иконки */
    dot?: boolean
    /** Root HTML element tag / Корневой HTML-тег */
    tag?: CalendarEventTag
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarEventProps = CalendarEventPropsBasic & CalendarEventPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarEvent = {
  dot: true,
  tag: 'button' as const,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
