import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ClockDialPropsInclude } from './basicTypes'
import type { ClockDialProps } from './props'
import type { ClockDialExpose, ClockDialSlots } from './types'

/**
 * Class for embedding the ClockDial component in other constructors.
 *
 * Класс для встраивания компонента ClockDial в другие конструкторы.
 */
export class ClockDialInclude extends ComponentIncludeAbstract<
  ClockDialPropsInclude,
  ClockDialProps,
  ClockDialExpose,
  ClockDialSlots
> {
  /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'clockDial'

  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'clockDialAttrs'
}
