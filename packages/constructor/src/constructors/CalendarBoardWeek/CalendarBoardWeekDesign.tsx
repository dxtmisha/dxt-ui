import type { ConstrOptions } from '@dxtmisha/functional'

import { CalendarBoardTimelineDesign } from '../CalendarBoardTimeline'
import { CalendarBoardWeek } from './CalendarBoardWeek'

import type { CalendarBoardWeekPropsBasic } from './props'
import type {
  CalendarBoardWeekClasses,
  CalendarBoardWeekComponents,
  CalendarBoardWeekEmits,
  CalendarBoardWeekExpose
} from './types'

/**
 * CalendarBoardWeekDesign rendering class inheriting CalendarBoardTimelineDesign.
 *
 * Класс рендеринга CalendarBoardWeekDesign, наследующий CalendarBoardTimelineDesign.
 */
export class CalendarBoardWeekDesign<
  COMP extends CalendarBoardWeekComponents,
  EXPOSE extends CalendarBoardWeekExpose,
  CLASSES extends CalendarBoardWeekClasses,
  P extends CalendarBoardWeekPropsBasic
> extends CalendarBoardTimelineDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor for CalendarBoardWeekDesign.
   *
   * Конструктор для CalendarBoardWeekDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardWeekEmits, P>,
    ItemConstructor: typeof CalendarBoardWeek = CalendarBoardWeek
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }
}
