import type { ConstrBind } from '@dxtmisha/functional'

import type { CalendarBoardView } from '../../types/calendarTypes'
import type { CalendarBoardViewsProps } from './props'

/** Visibility flags accepted by resolveViews / Флаги видимости режимов для resolveViews */
export type CalendarBoardViewsVisibilityProps = {
  /** Explicit ordered list of enabled views / Явный упорядоченный список доступных режимов */
  views?: readonly CalendarBoardView[]
  /** Whether to include the Day view / Показывать ли режим «День» */
  showDay?: boolean
  /** Whether to include the Week view / Показывать ли режим «Неделя» */
  showWeek?: boolean
  /** Whether to include the Month view / Показывать ли режим «Месяц» */
  showMonth?: boolean
  /** Whether to include the Year view / Показывать ли режим «Год» */
  showYear?: boolean
}

/** Single view option item passed to SegmentControl / Элемент списка режимов для SegmentControl */
export type CalendarBoardViewsOption = {
  /** Localized display label / Локализованная подпись режима */
  label: string
  /** Canonical view identifier / Канонический идентификатор режима */
  value: CalendarBoardView
  /** Disabled state of the option / Состояние отключения элемента */
  disabled?: boolean
  /** Read-only state of the option / Состояние только для чтения элемента */
  readonly?: boolean
}

/** Component map for including CalendarBoardViews / Карта компонентов для подключения CalendarBoardViews */
export type CalendarBoardViewsComponentInclude = {
  /** CalendarBoardViews component configuration / Конфигурация компонента CalendarBoardViews */
  calendarBoardViews?: object
}

/**
 * Shared parent properties forwarded to an embedded CalendarBoardViews component.
 *
 * Общие свойства родителя, передаваемые во встроенный CalendarBoardViews.
 * @template Views CalendarBoardViews props contract / контракт свойств CalendarBoardViews
 */
export type CalendarBoardViewsPropsInclude<
  Views extends CalendarBoardViewsProps = CalendarBoardViewsProps
> = {
  /** Additional attributes forwarded to CalendarBoardViews / Дополнительные атрибуты для CalendarBoardViews */
  viewsAttrs?: ConstrBind<Views>
}

export type { CalendarBoardView }
