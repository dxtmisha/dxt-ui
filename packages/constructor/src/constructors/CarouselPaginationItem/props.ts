import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { TextSlidePropsInclude } from '../../types/textTypes'

/** CarouselPaginationItem design token properties / Свойства дизайн-токенов CarouselPaginationItem */
export type CarouselPaginationItemPropsToken = {
  // :type [!] System label / Системная метка
  type?: 'bullet' | 'dot' | 'line'
  vertical?: boolean
  selected?: boolean
  readonly?: boolean
  disabled?: boolean
  scale?: 'none' | 'xs' | 'sm' | 'md'
  // :type [!] System label / Системная метка
}

/** Basic properties of the CarouselPaginationItem component / Базовые свойства компонента CarouselPaginationItem */
export type CarouselPaginationItemPropsBasic = AriaLabelPropsInclude
  & EnabledProps
  & EventClickProps
  & TextSlidePropsInclude

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & CarouselPaginationItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCarouselPaginationItem: CarouselPaginationItemProps = {
  ...{
    // :default [!] System label / Системная метка
    type: 'dot',
    scale: 'md'
    // :default [!] System label / Системная метка
  }
}
