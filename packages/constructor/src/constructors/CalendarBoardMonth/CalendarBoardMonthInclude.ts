import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardMonthPropsInclude } from './basicTypes'
import type { CalendarBoardMonthProps } from './props'
import type { CalendarBoardMonthExpose, CalendarBoardMonthSlots } from './types'

/**
 * Class for embedding CalendarBoardMonth inside CalendarBoard.
 *
 * Класс для встраивания CalendarBoardMonth внутрь CalendarBoard.
 */
export class CalendarBoardMonthInclude<
  Props extends CalendarBoardMonthPropsInclude = CalendarBoardMonthPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardMonthProps> = ConstrBind<CalendarBoardMonthProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardMonthExpose,
    CalendarBoardMonthSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarBoardMonth'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'monthAttrs'
}
