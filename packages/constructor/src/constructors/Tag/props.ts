import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { LabelProps } from '../../types/labelTypes'
import type { TextClosePropsInclude } from '../../types/textTypes'

/** Tag design token properties / Свойства дизайн-токенов Tag */
type TagPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  dot?: boolean
  closable?: boolean
  hide?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Tag component / Базовые свойства компонента Tag */
export type TagPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = AriaLabelPropsInclude
  & EnabledProps
  & IconPropsInclude<Icon>
  & LabelProps
  & SkeletonPropsInclude
  & TextClosePropsInclude
  & {
    /** Close button icon / Иконка кнопки закрытия */
    iconClose?: IconValue<Icon>
    /** Root HTML tag name / Имя корневого HTML-тега */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TagProps = TagPropsBasic & TagPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTag = {
  tag: 'span',
  iconClose: 'close',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
