import { getObjectNoUndefined, isFilledOrNumber } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { PricePropsInclude } from './basicTypes'
import type { PriceProps } from './props'
import type { PriceExpose, PriceSlots } from './types'

/**
 * Embeds the Price component into other components.
 *
 * Подключает компонент Price внутри других компонентов.
 */
export class PriceInclude extends ComponentIncludeAbstract<
  PricePropsInclude,
  PriceProps,
  PriceExpose,
  PriceSlots
> {
  /**
   * Checks whether a price is specified.
   *
   * Проверяет, задана ли цена.
   * @param props input properties / входные свойства
   * @returns true if the price should be shown / true, если цену нужно показать
   */
  static is(props?: PricePropsInclude): boolean {
    return isFilledOrNumber(props?.price)
      || isFilledOrNumber(props?.priceAttrs?.value)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'price'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'priceAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /** Whether the price should be displayed / Нужно ли отображать цену */
  override get is(): boolean {
    return PriceInclude.is(this.getProps())
  }

  /** Properties built from the parent / Свойства, собранные из родителя */
  protected override getExtra(): Partial<PriceProps> {
    const props = this.getProps()

    return {
      ...super.getExtra(),
      ...getObjectNoUndefined({
        value: props.price,
        valueOld: props.priceOld,
        currency: props.currency
      })
    }
  }
}
