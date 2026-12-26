import type { LabelProps } from '../../types/labelTypes'
import type { IconPropsBasic, IconTrailingPropsInclude } from '../Icon'
import type { BadgePropsBasic, BadgePropsInclude } from '../Badge'
import type { ProgressPropsBasic, ProgressPropsInclude } from '../Progress'
import type { SkeletonPropsInclude } from '../Skeleton'

import type { EnabledProps } from '../../types/enabledTypes'
import type { EventClickProps } from '../../types/eventClickTypes'
import type { AriaRolePropsInclude } from '../../types/ariaTypes'

/** Design token properties for TabItem / Свойства дизайн-токенов для TabItem */
type TabItemPropsToken = {
  // :type [!] System label / Системная метка
  focus?: boolean
  open?: boolean
  selected?: boolean
  readonly?: boolean
  disabled?: boolean
  adaptive?: 'iconAlways' | 'auto'
  container?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties type for TabItem component /
 * Базовый тип свойств для компонента TabItem
 */
export type TabItemPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Badge extends BadgePropsBasic = BadgePropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic
> = LabelProps
  & IconTrailingPropsInclude<Icon>
  & BadgePropsInclude<Badge>
  & ProgressPropsInclude<Progress>
  & SkeletonPropsInclude
  & EnabledProps
  & EventClickProps
  & AriaRolePropsInclude
  & {
    /** HTML tag for the tab item / HTML-тег для элемента вкладки */
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string
    /**
     * Tabindex of the element, -1 by default; set 0 for an item used on its own /
     * Tabindex элемента, по умолчанию -1; задайте 0 для элемента, используемого отдельно
     */
    tabindex?: number | string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TabItemProps = TabItemPropsBasic & TabItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTabItem = {
  role: 'tab',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
