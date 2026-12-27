import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional'

import type { CalendarBoardEventInput } from '../../types/calendarTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { CalendarPropsBasic, CalendarPropsInclude } from '../Calendar'
import type { SkeletonPropsInclude } from '../Skeleton'

/** CalendarBoardYear design token properties / Свойства дизайн-токенов CalendarBoardYear */
type CalendarBoardYearPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardYear component.
 *
 * Базовые свойства компонента CalendarBoardYear.
 */
export type CalendarBoardYearPropsBasic<
  Calendar extends CalendarPropsBasic = CalendarPropsBasic
> = EnabledProps
  & CalendarPropsInclude<Calendar>
  & SkeletonPropsInclude
  & {
    /** Anchor date determining the displayed year (YYYY-MM-DD) / Опорная дата отображаемого года */
    viewDate?: NumberOrStringOrDate
    /** List of events rendered as indicator dots on matching days / Список событий для индикаторов-точек на днях */
    events?: readonly CalendarBoardEventInput[]
    /** BCP 47 locale identifier / Идентификатор локали BCP 47 */
    locale?: string
    /** Explicit first day of week override / Явный первый день недели */
    firstDayOfWeek?: GeoFirstDay
    /** Explicit today override for deterministic SSR / Явная сегодняшняя дата для детерминированного SSR */
    today?: NumberOrStringOrDate
    /** Shows today highlight inside mini-months / Подсвечивает сегодняшний день */
    showToday?: boolean
    /** Maximum indicator dots shown per day cell / Максимум точек-индикаторов в ячейке дня */
    maxDots?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardYearProps = CalendarBoardYearPropsBasic & CalendarBoardYearPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardYear = {
  showToday: true,
  maxDots: 3,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
