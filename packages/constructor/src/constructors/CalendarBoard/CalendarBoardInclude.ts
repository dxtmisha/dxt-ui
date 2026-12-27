import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardPropsInclude } from './basicTypes'
import type { CalendarBoardProps } from './props'
import type { CalendarBoardExpose, CalendarBoardSlots } from './types'

/**
 * Class for embedding CalendarBoard inside other constructors.
 *
 * Класс для встраивания CalendarBoard внутрь других конструкторов.
 */
export class CalendarBoardInclude<
  Props extends CalendarBoardPropsInclude = CalendarBoardPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardProps> = ConstrBind<CalendarBoardProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardExpose,
    CalendarBoardSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarBoard'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'calendarBoardAttrs'
}
