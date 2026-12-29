import type { VNode } from 'vue'
import { isFilled } from '@dxtmisha/functional'
import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

import { SchemaStaticInclude } from '../../classes/SchemaStaticInclude'

import type { SchemaList } from '../../types/schemaTypes'
import type { PriceProps } from './props'

/**
 * Schema.org microdata for a standalone Price component (`Offer`).
 *
 * Микроразметка schema.org для самостоятельного компонента Price (`Offer`).
 */
export class PriceSchema {
  /**
   * Checks whether `Offer` microdata should be emitted.
   *
   * Проверяет, нужно ли выводить микроразметку `Offer`.
   * @param props component properties / свойства компонента
   * @returns true when enabled with a non-negative price, currency, and no skeleton / true, если включена с неотрицательной ценой, валютой и без скелетона
   */
  static is(props: Readonly<PriceProps>): boolean {
    const price = toNumberOrUndefined(props.value)

    return Boolean(
      props.schema
      && !props.isSkeleton
      && price !== undefined
      && price >= 0
      && isFilled(props.currency)
    )
  }

  /**
   * Constructor for PriceSchema.
   *
   * Конструктор для PriceSchema.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<PriceProps>
  ) {
  }

  /**
   * Microdata attributes for the root price element.
   *
   * Атрибуты микроразметки для корневого элемента цены.
   * @returns microdata attributes / атрибуты микроразметки
   */
  get binds(): SchemaList {
    return this.is() ? SchemaStaticInclude.scope('Offer') : {}
  }

  /**
   * Whether the microdata is enabled. Placeholder data of the skeleton is not marked up.
   *
   * Выводится ли микроразметка. Временные данные скелетона не размечаются.
   * @returns true when enabled / true, если включена
   */
  is(): boolean {
    return PriceSchema.is(this.props)
  }

  /**
   * Renders hidden meta tags for `price` and `priceCurrency`.
   *
   * Отрисовывает скрытые мета-теги для `price` и `priceCurrency`.
   * @returns array of microdata VNodes / массив VNode микроразметки
   */
  render(): VNode[] {
    if (!this.is()) {
      return []
    }

    return [
      ...SchemaStaticInclude.renderMeta('price', toNumberOrUndefined(this.props.value)),
      ...SchemaStaticInclude.renderMeta('priceCurrency', this.props.currency)
    ]
  }
}
