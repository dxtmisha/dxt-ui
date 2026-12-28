import { type CalendarBoardPropsBasic, defaultsCalendarBoard } from '@dxtmisha/constructor/CalendarBoard'
import type { ButtonProps } from '../Button'
import type { CalendarBoardDayProps } from '../CalendarBoardDay'
import type { CalendarBoardMonthProps } from '../CalendarBoardMonth'
import type { CalendarBoardViewsProps } from '../CalendarBoardViews'
import type { CalendarBoardWeekProps } from '../CalendarBoardWeek'
import type { CalendarBoardYearProps } from '../CalendarBoardYear'

export const propsValues = {
  // :values [!] System label / Системная метка
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  bordered?: boolean
  disabled?: boolean
  readonly?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CalendarBoardProps = CalendarBoardPropsBasic<
  ButtonProps,
  CalendarBoardViewsProps,
  CalendarBoardDayProps,
  CalendarBoardWeekProps,
  CalendarBoardMonthProps,
  CalendarBoardYearProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCalendarBoard,
  iconPrevious: 'chevron_left',
  iconToday: 'today',
  iconNext: 'chevron_right',
  ...{
    // :default [!] System label / Системная метка
    bordered: true
    // :default [!] System label / Системная метка
  }
}
