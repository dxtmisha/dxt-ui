import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardDayPropsInclude } from './basicTypes'
import type { CalendarBoardDayProps } from './props'
import type { CalendarBoardDayExpose, CalendarBoardDaySlots } from './types'

/**
 * Include class for embedding CalendarBoardDay inside CalendarBoard or custom layouts.
 *
 * Класс включения для встраивания CalendarBoardDay в CalendarBoard или пользовательские шаблоны.
 */
export class CalendarBoardDayInclude<
  Props extends CalendarBoardDayPropsInclude = CalendarBoardDayPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardDayProps> = ConstrBind<CalendarBoardDayProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardDayExpose,
    CalendarBoardDaySlots
  > {
  /** Registered component key / Ключ зарегистрированного компонента */
  protected override readonly name = 'calendarBoardDay'

  /** Parent attribute bag property name / Имя свойства дополнительных атрибутов родителя */
  protected override readonly propsAttrsName = 'dayAttrs'
}
