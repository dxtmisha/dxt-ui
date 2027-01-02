import type { NumberOrString } from '@dxtmisha/functional'

import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { BadgePropsBasic, BadgePropsInclude } from '../Badge'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { PricePropsBasic, PricePropsInclude } from '../Price'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { DescriptionProps } from '../../types/descriptionTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { TextNotIncludedPropsInclude } from '../../types/textTypes'
import type { PricingCardFeatureValue } from './basicTypes'

/** PricingCard design token properties / Свойства дизайн-токенов PricingCard */
type PricingCardPropsToken = {
  // :type [!] System label / Системная метка
  featured?: boolean
  align?: 'start' | 'center'
  // :type [!] System label / Системная метка
}

/** Basic properties of the PricingCard component / Базовые свойства компонента PricingCard */
export type PricingCardPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Price extends PricePropsBasic = PricePropsBasic
> = ActionsPropsInclude<Actions>
  & BadgePropsInclude<Badge>
  & PricePropsInclude<Price>
  & DescriptionProps
  & LabelProps
  & SkeletonPropsInclude
  & TextNotIncludedPropsInclude
  & {
    /** Features of the plan / Возможности тарифа */
    features?: PricingCardFeatureValue[]
    /** Billing period after the price, e.g. "/ month" / Период оплаты после цены, например "/ месяц" */
    period?: NumberOrString

    /** Icon of an included feature / Иконка входящей возможности */
    iconIncluded?: IconValue<Icon>
    /** Icon of a missing feature / Иконка отсутствующей возможности */
    iconExcluded?: IconValue<Icon>

    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
    /** HTML tag of the plan name / HTML-тег названия тарифа */
    tagHeader?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PricingCardProps = PricingCardPropsBasic & PricingCardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPricingCard = {
  iconIncluded: 'check',
  iconExcluded: 'close',
  tag: 'article',
  tagHeader: 'h3',
  ...{
    // :default [!] System label / Системная метка
    align: 'start'
    // :default [!] System label / Системная метка
  }
}
