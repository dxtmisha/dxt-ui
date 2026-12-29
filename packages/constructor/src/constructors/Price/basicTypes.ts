import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { PricePropsBasic } from './props'

/** Data passed to the Price slots / Данные, передаваемые в слоты Price */
export type PriceSlotData = {
  /** Current price / Текущая цена */
  value?: NumberOrString
  /** Price before the discount / Цена до скидки */
  valueOld?: NumberOrString
  /** Currency code / Код валюты */
  currency?: string
  /** Discount in percent / Скидка в процентах */
  discount?: number
}

/** Component map for including the Price component / Карта компонентов для подключения компонента Price */
export type PriceComponentInclude = {
  /** Price component configuration / Конфигурация компонента Price */
  price?: object
}

/** Props used to include and configure the Price component / Свойства для подключения компонента Price */
export type PricePropsInclude<
  Price extends PricePropsBasic = PricePropsBasic
> = {
  /** Current price / Текущая цена */
  price?: NumberOrString
  /** Price before the discount / Цена до скидки */
  priceOld?: NumberOrString
  /** Currency code / Код валюты */
  currency?: string
  /** Additional attributes for Price / Дополнительные атрибуты для Price */
  priceAttrs?: ConstrBind<Price>
}
