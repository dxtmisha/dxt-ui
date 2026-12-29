import { getObjectNoUndefined, isFilledOrNumber } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { QuantityPropsInclude } from './basicTypes'
import type { QuantityProps } from './props'
import type { QuantityExpose, QuantitySlots } from './types'

/**
 * Embeds the Quantity component into other components.
 *
 * Подключает компонент Quantity внутри других компонентов.
 */
export class QuantityInclude extends ComponentIncludeAbstract<
  QuantityPropsInclude,
  QuantityProps,
  QuantityExpose,
  QuantitySlots
> {
  /**
   * Checks whether a quantity configuration or value is specified.
   *
   * Проверяет, задано ли значение или конфигурация количества.
   * @param props input properties / входные свойства
   * @returns true if Quantity should be rendered / true, если Quantity нужно отобразить
   */
  static is(props?: QuantityPropsInclude): boolean {
    return isFilledOrNumber(props?.quantity)
      || Boolean(props?.quantityAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'quantity'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'quantityAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /** Whether the Quantity component should be displayed / Нужно ли отображать компонент Quantity */
  override get is(): boolean {
    return QuantityInclude.is(this.getProps())
  }

  /** Properties built from the parent / Свойства, собранные из родителя */
  protected override getExtra(): Partial<QuantityProps> {
    const props = this.getProps()

    return {
      ...super.getExtra(),
      ...getObjectNoUndefined({
        value: props.quantity
      })
    }
  }
}
