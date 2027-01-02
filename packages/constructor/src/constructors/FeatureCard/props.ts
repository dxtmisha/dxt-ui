import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { IconPropsBasic, IconPropsInclude } from '../Icon'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { DescriptionProps } from '../../types/descriptionTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'

/** FeatureCard design token properties / Свойства дизайн-токенов FeatureCard */
type FeatureCardPropsToken = {
  // :type [!] System label / Системная метка
  horizontal?: boolean
  align?: 'start' | 'center'
  // :type [!] System label / Системная метка
}

/** Basic properties of the FeatureCard component / Базовые свойства компонента FeatureCard */
export type FeatureCardPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = ActionsPropsInclude<Actions>
  & IconPropsInclude<Icon>
  & ImagePropsInclude<Image>
  & DescriptionProps
  & EventClickProps
  & LabelProps
  & SkeletonPropsInclude
  & {
    /** HTML tag of the root element / HTML-тег корневого элемента */
    tag?: string
    /** HTML tag of the title / HTML-тег заголовка */
    tagHeader?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FeatureCardProps = FeatureCardPropsBasic & FeatureCardPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFeatureCard = {
  tag: 'article',
  tagHeader: 'h3',
  ...{
    // :default [!] System label / Системная метка
    align: 'start'
    // :default [!] System label / Системная метка
  }
}
