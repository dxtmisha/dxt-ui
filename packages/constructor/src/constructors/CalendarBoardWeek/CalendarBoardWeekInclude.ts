import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardWeekPropsInclude } from './basicTypes'
import type { CalendarBoardWeekProps } from './props'
import type { CalendarBoardWeekExpose, CalendarBoardWeekSlots } from './types'

/**
 * Include class for embedding CalendarBoardWeek inside CalendarBoard or custom layouts.
 *
 * Класс включения для встраивания CalendarBoardWeek в CalendarBoard или пользовательские шаблоны.
 */
export class CalendarBoardWeekInclude<
  Props extends CalendarBoardWeekPropsInclude = CalendarBoardWeekPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardWeekProps> = ConstrBind<CalendarBoardWeekProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardWeekExpose,
    CalendarBoardWeekSlots
  > {
  /** Registered component key / Ключ зарегистрированного компонента */
  protected override readonly name = 'calendarBoardWeek'

  /** Parent attribute bag property name / Имя свойства дополнительных атрибутов родителя */
  protected override readonly propsAttrsName = 'weekAttrs'
}
