import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ComponentIncludeExposeItem } from '../../types/componentInclude'
import type { ClockInputPropsInclude } from './basicTypes'
import type { ClockInputProps } from './props'
import type { ClockInputExpose, ClockInputSlots } from './types'

/**
 * Class for embedding the ClockInput component in other constructors.
 *
 * Класс для встраивания компонента ClockInput в другие конструкторы.
 */
export class ClockInputInclude extends ComponentIncludeAbstract<
  ClockInputPropsInclude,
  ClockInputProps,
  ClockInputExpose,
  ClockInputSlots
> {
  /** Methods of ClockInput available to the parent / Методы ClockInput, доступные родителю */
  protected override readonly exposeItems: ComponentIncludeExposeItem[] | undefined = [
    { name: 'focus' },
    { name: 'reset' }
  ]

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'clockInput'

  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'clockInputAttrs'
}
