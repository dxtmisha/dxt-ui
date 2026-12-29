import type { ConstrBind } from '@dxtmisha/functional'

import type { TagPropsBasic } from './props'

/** Component map for including the Tag component / Карта компонентов для подключения компонента Tag */
export type TagComponentInclude = {
  /** Tag component configuration / Конфигурация компонента Tag */
  tag?: object
}

/** Props used to configure an embedded Tag / Свойства для настройки встроенного Tag */
export type TagPropsInclude<
  Tag extends TagPropsBasic = TagPropsBasic
> = {
  /** Additional attributes for Tag / Дополнительные атрибуты для Tag */
  tagAttrs?: ConstrBind<Tag>
}
