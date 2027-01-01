import type { ConstrBind } from '@dxtmisha/functional'

import type { SocialItemPropsBasic } from './props'

/** Type describing components for nested social items / Тип, описывающий компоненты для вложенных социальных ссылок */
export type SocialItemComponentInclude = {
  /** SocialItem component / Компонент SocialItem */
  socialItem?: object
}

/** Type describing properties for nested social items / Тип, описывающий свойства для вложенных социальных ссылок */
export type SocialItemPropsInclude<
  SocialItemProps extends SocialItemPropsBasic = SocialItemPropsBasic
> = {
  /** List of social links / Список ссылок на социальные сети */
  list?: readonly SocialItemProps[]
  /** Shared attributes for the item component / Общие атрибуты для компонента элемента */
  itemAttrs?: ConstrBind<SocialItemProps>
}
