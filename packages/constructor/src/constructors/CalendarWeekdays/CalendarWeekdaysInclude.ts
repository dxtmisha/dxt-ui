import type { ConstrBind } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CalendarWeekdaysPropsInclude } from './basicTypes'
import type { CalendarWeekdaysProps } from './props'
import type { CalendarWeekdaysExpose, CalendarWeekdaysSlots } from './types'

/** Keys forwarded from parent properties when not explicitly overridden on weekdaysAttrs / Ключи, передаваемые из свойств родителя */
const FORWARDED_KEYS = [
  'locale',
  'firstDayOfWeek',
  'weekdayFormat',
  'isSkeleton'
] as const

/**
 * Class for embedding CalendarWeekdays inside calendar containers.
 *
 * Класс для встраивания CalendarWeekdays внутрь контейнеров календаря.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child CalendarWeekdays properties type / тип свойств дочернего CalendarWeekdays
 */
export class CalendarWeekdaysInclude<
  Props extends CalendarWeekdaysPropsInclude = CalendarWeekdaysPropsInclude,
  PropsExtra extends CalendarWeekdaysProps = CalendarWeekdaysProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarWeekdaysExpose,
    CalendarWeekdaysSlots
  > {
  /** Disables binding a single ref when multiple instances may render / Отключает привязку единого ref */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarWeekdays'

  /** Name of the property containing weekday attributes / Название свойства с атрибутами строки дней недели */
  protected override readonly propsAttrsName = 'weekdaysAttrs'

  /**
   * Returns the parent container's weekdays sub-element BEM class name.
   *
   * Возвращает имя BEM-субкласса строки дней недели родительского контейнера.
   * @returns weekdays sub-element class name / имя субкласса строки дней недели
   */
  protected override getClassName(): string {
    return this.naming.getSubClass('weekdays')
  }

  /**
   * Builds and resolves bindings forwarding locale, firstDayOfWeek, weekdayFormat, and isSkeleton.
   *
   * Формирует и разрешает привязки с пробросом locale, firstDayOfWeek, weekdayFormat и isSkeleton.
   * @returns resolved bindings / разрешённые привязки
   */
  protected override toBinds(): Partial<ConstrBind<PropsExtra>> {
    const props = this.getProps()
    const binds = super.toBinds()
    const forwarded: Partial<ConstrBind<PropsExtra>> = {}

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
