import type { CalendarBoardView } from '../../types/calendarTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { ModelProps } from '../../types/modelTypes'
import type {
  TextCalendarPropsInclude,
  TextDayPropsInclude,
  TextMonthPropsInclude,
  TextWeekPropsInclude,
  TextYearPropsInclude
} from '../../types/textTypes'
import type { SegmentControlPropsBasic, SegmentControlPropsInclude } from '../SegmentControl'

/** CalendarBoardViews design token properties / Свойства дизайн-токенов CalendarBoardViews */
type CalendarBoardViewsPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the CalendarBoardViews view-switcher constructor.
 *
 * Базовые свойства конструктора переключателя режимов CalendarBoardViews.
 */
export type CalendarBoardViewsPropsBasic<
  SegmentControl extends SegmentControlPropsBasic = SegmentControlPropsBasic
> = ModelProps<CalendarBoardView>
  & EnabledProps
  & SegmentControlPropsInclude<SegmentControl>
  & TextCalendarPropsInclude
  & TextDayPropsInclude
  & TextWeekPropsInclude
  & TextMonthPropsInclude
  & TextYearPropsInclude
  & {
    /** Initial/controlled selected view mode / Выбранный режим просмотра */
    value?: CalendarBoardView
    /** Explicit ordered list of enabled views / Явный упорядоченный список доступных режимов */
    views?: readonly CalendarBoardView[]
    /** Whether to display the Day view option / Показывать ли режим «День» */
    showDay?: boolean
    /** Whether to display the Week view option / Показывать ли режим «Неделя» */
    showWeek?: boolean
    /** Whether to display the Month view option / Показывать ли режим «Месяц» */
    showMonth?: boolean
    /** Whether to display the Year view option / Показывать ли режим «Год» */
    showYear?: boolean
    /** Hides the switcher automatically when 1 or fewer views remain visible / Скрывает переключатель, если доступен 1 или 0 режимов */
    hideSingle?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CalendarBoardViewsProps = CalendarBoardViewsPropsBasic & CalendarBoardViewsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCalendarBoardViews = {
  views: ['day', 'week', 'month', 'year'] as readonly CalendarBoardView[],
  showDay: true,
  showWeek: true,
  showMonth: true,
  showYear: true,
  hideSingle: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
