import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardYearPropsInclude } from './basicTypes'
import type { CalendarBoardYearProps } from './props'
import type { CalendarBoardYearExpose, CalendarBoardYearSlots } from './types'

/**
 * Class for embedding CalendarBoardYear inside CalendarBoard.
 *
 * Класс для встраивания CalendarBoardYear внутрь CalendarBoard.
 */
export class CalendarBoardYearInclude<
  Props extends CalendarBoardYearPropsInclude = CalendarBoardYearPropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardYearProps> = ConstrBind<CalendarBoardYearProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardYearExpose,
    CalendarBoardYearSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarBoardYear'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'yearAttrs'
}
