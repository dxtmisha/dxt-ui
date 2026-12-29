import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { FormattedNumberPropsBasic, FormattedNumberPropsInclude } from '../FormattedNumber'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { SchemaPropsInclude } from '../../types/schemaTypes'
import type { TextPriceOldPropsInclude } from '../../types/textTypes'

/** Price design token properties / Свойства дизайн-токенов Price */
type PricePropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  adaptive?: 'full' | 'oldBelowAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Price component / Базовые свойства компонента Price */
export type PricePropsBasic<
  FormattedNumber extends FormattedNumberPropsBasic = FormattedNumberPropsBasic
> = FormattedNumberPropsInclude<FormattedNumber>
  & SchemaPropsInclude
  & SkeletonPropsInclude
  & TextPriceOldPropsInclude
  & {
    // Value
    /** Current price / Текущая цена */
    value?: NumberOrString
    /** Price before the discount, shown only when higher than the current one / Цена до скидки, выводится, только если выше текущей */
    valueOld?: NumberOrString
    /** Currency code / Код валюты */
    currency?: string
    /** Language for formatting / Язык для форматирования */
    language?: string

    // Text
    /** Text before the price, e.g. "from" / Текст перед ценой, например "от" */
    prefix?: string
    /** Text after the price, e.g. "/ month" / Текст после цены, например "/ месяц" */
    suffix?: string

    // Status
    /** Hides the discount / Скрывает скидку */
    discountHide?: boolean

    // Style
    /** Additional attributes for the old price / Дополнительные атрибуты старой цены */
    valueOldAttrs?: ConstrBind<FormattedNumber>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PriceProps = PricePropsBasic & PricePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPrice = {
  ...{
    // :default [!] System label / Системная метка
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
