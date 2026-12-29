import { mergeProps, type Ref } from 'vue'
import type {
  ConstrBind,
  ConstrEmit,
  ConstrOptions,
  DesignComp,
  DesignName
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
   * Extends SelectValue bindings with default flag icon visibility controlled by `iconShow`.
   *
   * Дополняет привязки SelectValue видимостью иконки флага, управляемой через `iconShow`.
   * @param input field control bindings / привязки элемента управления поля
   * @param props menu control item properties / свойства элемента управления меню
   * @returns SelectValue binding properties / свойства привязки SelectValue
   */
  protected override getSelectValueBinds(
    input: FieldControl,
    props: MenuControlItem
  ): ConstrBind {
    return mergeProps(
      {
        iconShow: this.props.iconShow ?? true
      },
      super.getSelectValueBinds(input, props)
    )
  }
}
