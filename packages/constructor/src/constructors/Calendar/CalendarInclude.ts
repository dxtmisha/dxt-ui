import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarPropsInclude } from './basicTypes'
import type { CalendarProps } from './props'
import type { CalendarExpose, CalendarSlots } from './types'

/** Keys forwarded from parent properties when not explicitly overridden on calendarAttrs / Ключи, передаваемые из свойств родителя при отсутствии явного переопределения */
const FORWARDED_KEYS = [
  'min',
  'max',
  'locale',
  'range',
  'disabled',
  'readonly'
] as const

/**
 * Class for embedding the Calendar component in other constructors.
 *
 * Класс для встраивания компонента Calendar в другие конструкторы.
 */
export class CalendarInclude extends ComponentIncludeAbstract<
  CalendarPropsInclude,
  CalendarProps,
  CalendarExpose,
  CalendarSlots
> {
  /** Determines whether to initialize the element reference during binding / Определяет, нужно ли инициализировать ссылку на элемент при привязке */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendar'

  /** Name of the property containing component attributes / Название свойства, содержащего атрибуты компонента */
  protected override readonly propsAttrsName = 'calendarAttrs'

  /**
   * Builds and resolves bindings including shared calendar props from parent properties.
   *
   * Формирует и разрешает привязки, включая общие свойства календаря из свойств родителя.
   * @returns resolved bindings / разрешённые привязки
   */
  protected override toBinds(): Partial<ConstrBind<CalendarProps>> {
    const props = this.getProps()
    const binds = super.toBinds()
    const forwarded: Partial<ConstrBind<CalendarProps>> = {}

    for (const key of FORWARDED_KEYS) {
      if (props[key] !== undefined && binds[key] === undefined) {
        Object.assign(forwarded, { [key]: props[key] })
      }
    }

    if (Object.keys(forwarded).length === 0) {
      return binds
    }

    return {
      ...binds,
      ...forwarded
    }
  }
}
