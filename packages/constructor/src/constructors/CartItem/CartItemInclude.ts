import { isFilled } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CartItemPropsInclude } from './basicTypes'
import type { CartItemProps } from './props'
import type { CartItemExpose, CartItemSlots } from './types'

/**
 * Embeds the CartItem component into other components.
 *
 * Подключает компонент CartItem внутри других компонентов.
 */
export class CartItemInclude extends ComponentIncludeAbstract<
  CartItemPropsInclude,
  CartItemProps,
  CartItemExpose,
  CartItemSlots
> {
  /**
   * Checks whether CartItem attributes are provided.
   *
   * Проверяет, переданы ли атрибуты CartItem.
   * @param props input properties / входные свойства
   * @returns true if CartItem should be rendered / true, если CartItem нужно отобразить
   */
  static is(props?: CartItemPropsInclude): boolean {
    return isFilled(props?.cartItemAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'cartItem'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'cartItemAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /** Whether the CartItem component should be displayed / Нужно ли отображать компонент CartItem */
  override get is(): boolean {
    return CartItemInclude.is(this.getProps())
  }
}
