import { mergeProps, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrOptions,
  type DesignComp,
  type DesignName,
  isObjectNotArray,
  type ListList
} from '@dxtmisha/functional'

import type { FieldControl } from '../Field'
import type { MenuControlItem } from '../Menu'
import { SelectDesign } from '../Select'
import { InputCountry } from './InputCountry'

import type { InputCountryPropsBasic } from './props'
import type {
  InputCountryClasses,
  InputCountryComponents,
  InputCountryEmits,
  InputCountryExpose,
  InputCountrySlots
} from './types'

/**
 * Design constructor class for the InputCountry component.
 * Inherits SelectDesign rendering and passes flag icon visibility to SelectValue.
 *
 * Класс-конструктор дизайна для компонента InputCountry.
 * Наследует рендеринг SelectDesign и передаёт видимость иконки флага в SelectValue.
 */
export class InputCountryDesign<
  COMP extends InputCountryComponents,
  EXPOSE extends InputCountryExpose,
  CLASSES extends InputCountryClasses,
  P extends InputCountryPropsBasic
> extends SelectDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor for InputCountryDesign.
   *
   * Конструктор для InputCountryDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputCountryEmits, P>,
    ItemConstructor: new (
      props: Readonly<P>,
      element: Ref<HTMLElement | undefined>,
      naming: DesignName,
      components?: DesignComp<InputCountryComponents, P>,
      slots?: InputCountrySlots,
      emits?: ConstrEmit<InputCountryEmits>
    ) => InputCountry<P> = InputCountry
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }

  /**
   * Extends SelectValue bindings with default flag icon visibility controlled by `iconShow`
   * and resolves fallback `detail.icon` values for nested multi-code phone items in `multiple` mode.
   *
   * Дополняет привязки SelectValue видимостью иконки флага, управляемой через `iconShow`,
   * и подставляет резервную иконку `detail.icon` для вложенных элементов телефонных подкодов в режиме `multiple`.
   * @param input field control bindings / привязки элемента управления поля
   * @param props menu control item properties / свойства элемента управления меню
   * @returns SelectValue binding properties / свойства привязки SelectValue
   */
  protected override getSelectValueBinds(
    input: FieldControl,
    props: MenuControlItem
  ): ConstrBind {
    const selectedList = this.props.multiple
      ? this.resolveSelectedIcons(props.selectedList.value)
      : undefined

    return mergeProps(
      {
        iconShow: this.props.iconShow ?? true
      },
      super.getSelectValueBinds(input, props),
      selectedList ? { value: selectedList } : {}
    )
  }

  /**
   * Resolves missing top-level `icon` entries from `detail.icon` on selected list items
   * (e.g. nested multi-code dial items like Dominican Republic `+1-809`) without mutating source items.
   *
   * Подставляет отсутствующие верхнеуровневые `icon` из `detail.icon` для выбранных элементов списка
   * (например, вложенных телефонных подкодов Доминиканской Республики `+1-809`) без мутации исходных элементов.
   * @param items selected list items / выбранные элементы списка
   * @returns normalized list copy when any item needed fallback icon, otherwise undefined / нормализованная копия списка при наличии резервной иконки, иначе undefined
   */
  protected resolveSelectedIcons(
    items: ListList
  ): ListList | undefined {
    let hasFallback = false

    for (const item of items) {
      if (
        item.icon === undefined
        && isObjectNotArray(item.detail)
        && item.detail.icon !== undefined
      ) {
        hasFallback = true
        break
      }
    }

    if (!hasFallback) {
      return undefined
    }

    return items.map((item) => {
      if (
        item.icon === undefined
        && isObjectNotArray(item.detail)
        && item.detail.icon !== undefined
      ) {
        return {
          ...item,
          icon: item.detail.icon
        }
      }

      return item
    })
  }
}
