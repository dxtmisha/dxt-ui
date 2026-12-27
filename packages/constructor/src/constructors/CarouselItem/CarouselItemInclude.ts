// ai-none

import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  getObjectNoUndefined,
  type RawSlots
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type {
  CarouselItemListItem,
  CarouselItemPropsInclude
} from './basicTypes'
import type { CarouselItemProps } from './props'
import type { CarouselItemExpose, CarouselItemSlots } from './types'

/**
 * CarouselItemInclude manages embedding and rendering individual and listed CarouselItem
 * components inside parent carousel containers (such as Carousel and CarouselMultiple).
 *
 * Класс CarouselItemInclude управляет встраиванием и рендерингом отдельных и списочных компонентов
 * CarouselItem внутри родительских контейнеров карусели (например, Carousel и CarouselMultiple).
 *
 * @template Props parent input parameters / входные параметры родителя
 * @template PropsExtra additional item parameters / дополнительные параметры элемента
 */
export class CarouselItemInclude<
  Props extends CarouselItemPropsInclude = CarouselItemPropsInclude,
  PropsExtra extends CarouselItemProps = CarouselItemProps
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    CarouselItemExpose,
    CarouselItemSlots
  > {
  /** Prevents binding all rendered list items to a single shared element ref / Предотвращает привязку всех элементов списка к одному общему ref */
  protected override readonly hasInitElement: boolean = false
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'carouselItem'
  /** Name of the property containing shared item attributes / Название свойства с общими атрибутами элементов */
  protected override readonly propsAttrsName = 'carouselItemAttrs'

  /**
   * Renders a single CarouselItem VNode with merged shared and item-specific bindings.
   *
   * Рендерит один VNode компонента CarouselItem с объединёнными общими и индивидуальными привязками.
   * @param item slide item data / данные элемента слайда
   * @param index zero-based slide index / индекс слайда с нуля
   * @param total total number of slides / общее количество слайдов
   * @param selected whether the slide is currently selected / выбран ли слайд в данный момент
   * @param slotsChildren child slots forwarded to CarouselItem / дочерние слоты, передаваемые в CarouselItem
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @returns array of rendered VNodes / массив отрендеренных виртуальных узлов
   */
  readonly renderItem = (
    item: CarouselItemListItem,
    index: number,
    total: number,
    selected: boolean,
    slotsChildren?: CarouselItemSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>
  ): VNode[] => {
    if (!this.components) {
      return []
    }

    const { key, index: slotIndex, ...itemProps } = item
    const nodeKey = `carouselItem-${key ?? slotIndex ?? itemProps.value ?? itemProps.slide ?? index}`

    return this.components.render(
      this.name,
      mergeProps(
        this.binds.value,
        getObjectNoUndefined((attrs ?? {}) as Record<string, unknown>),
        getObjectNoUndefined(itemProps as Record<string, unknown>),
        getObjectNoUndefined({
          slide: itemProps.slide ?? index + 1,
          total: itemProps.total ?? total,
          selected: itemProps.selected ?? selected
        })
      ),
      slotsChildren as RawSlots,
      nodeKey
    )
  }

  /**
   * Renders a list of CarouselItem VNodes.
   *
   * Рендерит список VNode компонентов CarouselItem.
   * @param list list of slide items / список элементов слайдов
   * @param selectedIndex currently selected 1-based slide index / текущий выбранный индекс слайда (начиная с 1)
   * @param slotsChildren child slots forwarded to each CarouselItem / дочерние слоты для каждого CarouselItem
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @returns array of rendered VNodes / массив отрендеренных виртуальных узлов
   */
  readonly renderList = (
    list: readonly CarouselItemListItem[],
    selectedIndex: number,
    slotsChildren?: CarouselItemSlots,
    attrs?: Partial<ConstrBind<PropsExtra>>
  ): VNode[] => {
    if (
      !this.components
      || list.length === 0
    ) {
      return []
    }

    const total = list.length
    const result: VNode[] = []

    list.forEach((item, index) => {
      result.push(
        ...this.renderItem(
          item,
          index,
          total,
          selectedIndex === index + 1,
          slotsChildren,
          attrs
        )
      )
    })

    return result
  }

  /**
   * Returns the parent container's item sub-element BEM class name (e.g. `d1-carousel__item`).
   *
   * Возвращает имя BEM-субкласса элемента родительского контейнера (например, `d1-carousel__item`).
   * @returns item sub-element class name / имя субкласса элемента
   */
  protected override getClassName(): string {
    return this.naming.getSubClass('item')
  }
}
