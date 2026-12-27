// ai-none

import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  getObjectNoUndefined,
  type RawSlots
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  CarouselPaginationItemData,
  CarouselPaginationItemPropsInclude
} from './basicTypes'
import type { CarouselPaginationItemProps } from './props'
import type { CarouselPaginationItemExpose, CarouselPaginationItemSlots } from './types'

/**
 * CarouselPaginationItemInclude manages rendering individual and listed CarouselPaginationItem
 * components inside parent pagination containers (such as CarouselPagination).
 *
 * Класс CarouselPaginationItemInclude управляет рендерингом отдельных и списочных компонентов
 * CarouselPaginationItem внутри родительских контейнеров пагинации (например, CarouselPagination).
 *
 * @template Props parent input parameters / входные параметры родителя
 * @template PropsExtra additional item parameters / дополнительные параметры элемента
 */
export class CarouselPaginationItemInclude<
  Props extends CarouselPaginationItemPropsInclude = CarouselPaginationItemPropsInclude,
  PropsExtra extends CarouselPaginationItemProps = CarouselPaginationItemProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CarouselPaginationItemExpose,
    CarouselPaginationItemSlots
  > {
  /** Prevents binding all rendered list items to a single shared element ref / Предотвращает привязку всех элементов списка к одному общему ref */
  protected override readonly hasInitElement: boolean = false
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'carouselPaginationItem'
  /** Name of the property containing shared item attributes / Название свойства с общими атрибутами элементов */
  protected override readonly propsAttrsName = 'itemAttrs'

  /**
   * Renders a single CarouselPaginationItem VNode with merged shared and item-specific bindings.
   *
   * Рендерит один VNode компонента CarouselPaginationItem с объединёнными общими и индивидуальными привязками.
   * @param item pagination item data (value, selected, scale) / данные элемента пагинации (value, selected, scale)
   * @param slotsChildren child slots forwarded to CarouselPaginationItem / дочерние слоты, передаваемые в CarouselPaginationItem
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @returns array of rendered VNodes / массив отрендеренных виртуальных узлов
   */
  readonly renderItem = (
    item: CarouselPaginationItemData,
    slotsChildren?: CarouselPaginationItemSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>
  ): VNode[] => {
    if (!this.components) {
      return []
    }

    return this.components.render(
      this.name,
      mergeProps(
        this.binds.value,
        getObjectNoUndefined((attrs ?? {}) as Record<string, unknown>),
        getObjectNoUndefined({
          'value': item.value,
          'selected': item.selected,
          'scale': item.scale,
          'aria-setsize': item.setsize,
          'aria-posinset': item.posinset
        })
      ),
      slotsChildren as RawSlots,
      `carouselPaginationItem-${item.value}`
    )
  }

  /**
   * Renders a list of CarouselPaginationItem VNodes.
   *
   * Рендерит список VNode компонентов CarouselPaginationItem.
   * @param list list of pagination items / список элементов пагинации
   * @param slotsChildren child slots forwarded to each CarouselPaginationItem / дочерние слоты для каждого CarouselPaginationItem
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @returns array of rendered VNodes / массив отрендеренных виртуальных узлов
   */
  readonly renderList = (
    list: readonly CarouselPaginationItemData[],
    slotsChildren?: CarouselPaginationItemSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>
  ): VNode[] => {
    if (
      !this.components
      || list.length === 0
    ) {
      return []
    }

    const result: VNode[] = []

    list.forEach((item) => {
      result.push(...this.renderItem(item, slotsChildren, attrs))
    })

    return result
  }

  /**
   * Returns the parent container's item sub-element BEM class name (e.g. `d1-carouselPagination__item`).
   *
   * Возвращает имя BEM-субкласса элемента родительского контейнера (например, `d1-carouselPagination__item`).
   * @returns item sub-element class name / имя субкласса элемента
   */
  protected override getClassName(): string {
    return this.naming.getSubClass('item')
  }
}
