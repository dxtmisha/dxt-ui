import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  getObjectNoUndefined,
  type RawSlots
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  CalendarDayView,
  CalendarItemPropsInclude
} from './basicTypes'
import type { CalendarItemProps } from './props'
import type { CalendarItemExpose, CalendarItemSlots } from './types'

/**
 * Class for embedding and rendering CalendarItem day cells inside calendar containers.
 *
 * Класс для встраивания и рендеринга ячеек дня CalendarItem внутри контейнеров календаря.
 * @template Props parent properties type / тип свойств родителя
 * @template PropsExtra child CalendarItem properties type / тип свойств дочернего CalendarItem
 */
export class CalendarItemInclude<
  Props extends CalendarItemPropsInclude = CalendarItemPropsInclude,
  PropsExtra extends CalendarItemProps = CalendarItemProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CalendarItemExpose,
    CalendarItemSlots
  > {
  /** Prevents binding all rendered day cells to a single shared element ref / Предотвращает привязку всех ячеек дня к одному общему ref */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'calendarItem'

  /** Name of the property containing shared item attributes / Название свойства с общими атрибутами ячеек */
  protected override readonly propsAttrsName = 'itemAttrs'

  /**
   * Renders a single CalendarItem VNode for the given day view state.
   *
   * Рендерит один VNode компонента CalendarItem для переданного состояния дня.
   * @param dayView full day metadata and interactive state / полные метаданные и интерактивное состояние дня
   * @param extraAttrs optional per-day override attributes and listeners / необязательные переопределения атрибутов и слушателей для дня
   * @param slotsChildren optional slots forwarded to CalendarItem / необязательные слоты, передаваемые в CalendarItem
   * @returns array of rendered VNodes / массив отрендеренных виртуальных узлов
   */
  readonly renderItem = (
    dayView: CalendarDayView,
    extraAttrs?: Partial<ConstrBind<PropsExtra>>,
    slotsChildren?: CalendarItemSlots
  ): VNode[] => {
    if (!this.components) {
      return []
    }

    return this.components.render(
      this.name,
      mergeProps(
        this.binds.value,
        getObjectNoUndefined({
          value: dayView.value,
          label: dayView.label,
          ariaLabel: dayView.ariaLabel,
          selected: dayView.selected,
          today: dayView.today,
          rangeStart: dayView.rangeStart,
          rangeEnd: dayView.rangeEnd,
          inRange: dayView.inRange,
          inHoverRange: dayView.inHoverRange,
          hoverStart: dayView.hoverStart,
          hoverEnd: dayView.hoverEnd,
          outside: dayView.outside,
          disabled: dayView.disabled,
          focused: dayView.focused,
          item: dayView
        }),
        getObjectNoUndefined((extraAttrs ?? {}) as Record<string, unknown>)
      ),
      slotsChildren as RawSlots,
      `calendarItem-${dayView.value}`
    )
  }

  /**
   * Returns the parent container's item sub-element BEM class name.
   *
   * Возвращает имя BEM-субкласса элемента родительского контейнера.
   * @returns item sub-element class name / имя субкласса элемента
   */
  protected override getClassName(): string {
    return this.naming.getSubClass('item')
  }
}
