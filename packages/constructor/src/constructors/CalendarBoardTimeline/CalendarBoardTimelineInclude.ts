import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarBoardTimelinePropsInclude } from './basicTypes'
import type { CalendarBoardTimelineProps } from './props'
import type { CalendarBoardTimelineExpose, CalendarBoardTimelineSlots } from './types'

/**
 * Class for embedding CalendarBoardTimeline inside CalendarBoard.
 *
 * Класс для встраивания CalendarBoardTimeline внутрь CalendarBoard.
 */
export class CalendarBoardTimelineInclude<
  Props extends CalendarBoardTimelinePropsInclude = CalendarBoardTimelinePropsInclude,
  PropsExtra extends ConstrBind<CalendarBoardTimelineProps> = ConstrBind<CalendarBoardTimelineProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarBoardTimelineExpose,
    CalendarBoardTimelineSlots
  > {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarBoardTimeline'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'timelineAttrs'
}
