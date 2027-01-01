import type { AriaByPropsInclude, AriaLabelPropsInclude, AriaRolePropsInclude } from '../../types/ariaTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { SocialItemPropsBasic, SocialItemPropsInclude } from '../SocialItem'

/** SocialList design token properties / Свойства дизайн-токенов SocialList */
type SocialListPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the SocialList component / Базовые свойства компонента SocialList */
export type SocialListPropsBasic<
  SocialItem extends SocialItemPropsBasic = SocialItemPropsBasic
> = SocialItemPropsInclude<SocialItem>
  & AriaLabelPropsInclude
  & Pick<AriaByPropsInclude, 'ariaLabelledby'>
  & AriaRolePropsInclude
  & SkeletonPropsInclude

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SocialListProps = SocialListPropsBasic & SocialListPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSocialList = {
  role: 'group',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
