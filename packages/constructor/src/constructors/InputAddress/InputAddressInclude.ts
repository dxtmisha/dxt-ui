import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { InputAddressPropsInclude } from './basicTypes'
import type { InputAddressPropsBasic } from './props'
import type { InputAddressExpose, InputAddressSlots } from './types'

/**
 * Inclusion adapter for embedding InputAddress inside parent constructors.
 *
 * Адаптер включения для встраивания InputAddress внутрь родительских конструкторов.
 */
export class InputAddressInclude<
  Props extends InputAddressPropsInclude = InputAddressPropsInclude,
  PropsExtra extends InputAddressPropsBasic = InputAddressPropsBasic
> extends ComponentIncludeAbstract<
    Props,
    PropsExtra,
    InputAddressExpose,
    InputAddressSlots
  > {
  /** Sub-component registry name / Имя подкомпонента в реестре */
  protected override readonly name: string = 'inputAddress'

  /** Props key carrying extra attributes / Ключ свойств с дополнительными атрибутами */
  protected override readonly propsAttrsName = 'inputAddressAttrs'

  /**
   * Checks whether InputAddress component is registered and ready to render.
   *
   * Проверяет, зарегистрирован ли компонент InputAddress для рендеринга.
   * @returns true if registered / true, если зарегистрирован
   */
  override get is(): boolean {
    return Boolean(this.components?.is(this.name))
  }
}
