import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardViewsPropsInclude } from './basicTypes'
import type { CalendarBoardViewsProps } from './props'
import type { CalendarBoardViewsExpose, CalendarBoardViewsSlots } from './types'

/**
 * Include class for embedding CalendarBoardViews inside parent calendar constructors.
 *
 * Класс включения для встраивания CalendarBoardViews в родительские конструкторы календаря.
 */
export class CalendarBoardViewsInclude<
  Props extends CalendarBoardViewsPropsInclude = CalendarBoardViewsPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardViewsProps> = ConstrBind<CalendarBoardViewsProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardViewsExpose,
    CalendarBoardViewsSlots
  > {
  /** Registered component key / Ключ зарегистрированного компонента */
  protected override readonly name = 'calendarBoardViews'

  /** Parent attribute bag property name / Имя свойства дополнительных атрибутов родителя */
  protected override readonly propsAttrsName = 'viewsAttrs'
}
