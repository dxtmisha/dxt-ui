import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarEventPropsInclude } from './basicTypes'
import type { CalendarEventProps } from './props'
import type { CalendarEventExpose, CalendarEventSlots } from './types'

/**
 * Class for embedding CalendarEvent items inside CalendarBoard views.
 *
 * Класс для встраивания элементов CalendarEvent внутрь видов CalendarBoard.
 */
export class CalendarEventInclude<
  Props extends CalendarEventPropsInclude = CalendarEventPropsInclude,
  PropsExtra extends ConstrBind<CalendarEventProps> = ConstrBind<CalendarEventProps>
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarEventExpose,
    CalendarEventSlots
  > {
  /** Disables single element ref binding when rendering multiple event items / Отключает привязку единого ref при рендеринге списка событий */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarEvent'

  /** Property name containing forwarded attributes / Название свойства с передаваемыми атрибутами */
  protected override readonly propsAttrsName = 'eventAttrs'
}
