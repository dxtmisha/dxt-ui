import type { ConstrOptions } from '@dxtmisha/functional'

import { CalendarBoardTimelineDesign } from '../CalendarBoardTimeline'
import { CalendarBoardDay } from './CalendarBoardDay'

import type { CalendarBoardDayPropsBasic } from './props'
import type {
  CalendarBoardDayClasses,
  CalendarBoardDayComponents,
  CalendarBoardDayEmits,
  CalendarBoardDayExpose
} from './types'

/**
 * CalendarBoardDayDesign rendering class inheriting CalendarBoardTimelineDesign.
 *
 * Класс рендеринга CalendarBoardDayDesign, наследующий CalendarBoardTimelineDesign.
 */
export class CalendarBoardDayDesign<
  COMP extends CalendarBoardDayComponents,
  EXPOSE extends CalendarBoardDayExpose,
  CLASSES extends CalendarBoardDayClasses,
  P extends CalendarBoardDayPropsBasic
> extends CalendarBoardTimelineDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor for CalendarBoardDayDesign.
   *
   * Конструктор для CalendarBoardDayDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardDayEmits, P>,
    ItemConstructor: typeof CalendarBoardDay = CalendarBoardDay
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }
}
