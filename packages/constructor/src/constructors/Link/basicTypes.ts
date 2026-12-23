import type { ConstrBind } from '@dxtmisha/functional'

import type { LinkPropsBasic } from './props'

/**
 * Interface describing the set of components required for the Link include.
 *
 * Интерфейс, описывающий набор компонентов, необходимых для подключения ссылки.
 */
export type LinkComponentInclude = {
  /** Link component configuration / Конфигурация компонента ссылки */
  link?: object
}

/**
 * Type describing properties for embedding a Link component inside another component.
 * Allows passing additional bound attributes to the link via `linkAttrs`.
 *
 * Тип, описывающий свойства для встраивания компонента Link внутри другого компонента.
 * Позволяет передавать дополнительные привязанные атрибуты ссылке через `linkAttrs`.
 *
 * @template Link - The link props type used for typed attribute binding /
 *   Тип пропсов ссылки, используемый для типизированной привязки атрибутов
 */
export type LinkPropsInclude<
  Link extends LinkPropsBasic = LinkPropsBasic
> = {
  /** Bound attributes passed directly to the link component / Привязанные атрибуты, передаваемые напрямую в компонент ссылки */
  linkAttrs?: ConstrBind<Link>
}
