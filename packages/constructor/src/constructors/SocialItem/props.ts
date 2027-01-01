import type { InputSocialTypeValue } from '@dxtmisha/media'

import type { IconPropsBasic, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { LabelProps } from '../../types/labelTypes'

/** SocialItem design token properties / Свойства дизайн-токенов SocialItem */
type SocialItemPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the SocialItem component / Базовые свойства компонента SocialItem */
export type SocialItemPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = LabelProps
  & SkeletonPropsInclude
  & {
    // Value
    /** Type of social network / Тип социальной сети */
    type?: InputSocialTypeValue
    /** Username or profile address / Имя пользователя или адрес профиля */
    value?: string
    /** Ready link, takes priority over `value` / Готовая ссылка, имеет приоритет над `value` */
    href?: string
    /** Where to open the link / Где открывать ссылку */
    target?: string

    // Icon
    /** Icon of the social network / Иконка социальной сети */
    icon?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SocialItemProps = SocialItemPropsBasic & SocialItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSocialItem = {
  target: '_blank',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
