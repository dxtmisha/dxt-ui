import type { NumberOrString } from '@dxtmisha/functional'

import type { ActionsPropsBasic, ActionsPropsInclude } from '../Actions'
import type { ImagePropsBasic, ImagePropsInclude } from '../Image'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { DescriptionProps } from '../../types/descriptionTypes'
import type { LabelProps } from '../../types/labelTypes'

/** Hero design token properties / Свойства дизайн-токенов Hero */
type HeroPropsToken = {
  // :type [!] System label / Системная метка
  mediaPosition?: 'background' | 'start' | 'end' | 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
  // :type [!] System label / Системная метка
}

/** Basic properties of the Hero component / Базовые свойства компонента Hero */
export type HeroPropsBasic<
  Actions extends ActionsPropsBasic = ActionsPropsBasic,
  Image extends ImagePropsBasic = ImagePropsBasic
> = ActionsPropsInclude<Actions>
  & DescriptionProps
  & ImagePropsInclude<Image>
  & LabelProps
  & SkeletonPropsInclude
  & {
    /** Short text above the title / Короткий текст над заголовком */
    headline?: NumberOrString
    /** Root HTML tag / Корневой HTML-тег */
    tag?: string
    /** HTML tag of the title / HTML-тег заголовка */
    tagHeader?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type HeroProps = HeroPropsBasic & HeroPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsHero = {
  tag: 'section',
  tagHeader: 'h1',
  ...{
    // :default [!] System label / Системная метка
    mediaPosition: 'end',
    align: 'start'
    // :default [!] System label / Системная метка
  }
}
