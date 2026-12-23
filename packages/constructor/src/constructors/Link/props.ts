import type { ConstrHrefProps } from '@dxtmisha/functional'

import type { IconPropsBasic, IconTrailingPropsInclude } from '../Icon'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { EnabledProps } from '../../types/enabledTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { LabelProps } from '../../types/labelTypes'

/**
 * Type describing token properties for Link.
 *
 * Тип, описывающий свойства токенов для Link.
 */
type LinkPropsToken = {
  // :type [!] System label / Системная метка
  focus?: boolean
  disabled?: boolean
  selected?: boolean
  readonly?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing basic properties for the Link component.
 *
 * Тип, описывающий базовые свойства компонента Link.
 */
export type LinkPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic
> = LabelProps
  & EnabledProps
  & IconTrailingPropsInclude<Icon>
  & EventClickProps
  & ConstrHrefProps
  & AriaLabelPropsInclude

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type LinkProps = LinkPropsBasic & LinkPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsLink = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
