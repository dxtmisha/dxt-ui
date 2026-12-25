import type { ListSelectedList } from '@dxtmisha/functional'

import type { ModelPropsCompact, ModelPropsMenu } from '../../types/modelTypes'
import type { TextNavigationPropsInclude } from '../../types/textTypes'

import type { MotionAxisPropsBasic, MotionAxisPropsInclude } from '../MotionAxis'
import type { MotionFadePropsBasic, MotionFadePropsInclude } from '../MotionFade'
import type { NavigationItemPropsBasic } from '../NavigationItem'
import type { NavigationListPropsBasic, NavigationListPropsInclude } from '../NavigationList'
import type { NavigationRailPropsBasic, NavigationRailPropsInclude } from '../NavigationRail'

import type { NavigationPanelListRecord } from './basicTypes'

/** NavigationPanel design token properties / Свойства дизайн-токенов NavigationPanel */
type NavigationPanelPropsToken = {
  // :type [!] System label / Системная метка
  compact?: boolean
  adaptive?: 'compactAlways'
  // :type [!] System label / Системная метка
}

/** Basic properties of the NavigationPanel component / Базовые свойства компонента NavigationPanel */
export type NavigationPanelPropsBasic<
  NavigationItem extends NavigationItemPropsBasic = NavigationItemPropsBasic,
  NavigationList extends NavigationListPropsBasic = NavigationListPropsBasic,
  NavigationRail extends NavigationRailPropsBasic = NavigationRailPropsBasic,
  MotionAxis extends MotionAxisPropsBasic = MotionAxisPropsBasic,
  MotionFade extends MotionFadePropsBasic = MotionFadePropsBasic
> = NavigationListPropsInclude<NavigationList>
  & NavigationRailPropsInclude<NavigationRail>
  & Pick<MotionAxisPropsInclude<MotionAxis>, 'motionAxisAttrs'>
  & MotionFadePropsInclude<MotionFade>
  & TextNavigationPropsInclude
  & ModelPropsCompact
  & ModelPropsMenu
  & {
    /** Status / Статус */
    /** Name of the open additional menu, its content comes from the slot with the same name / Название открытого дополнительного меню, содержимое берётся из слота с тем же названием */
    menu?: string
    /** List of selected items / Список выбранных элементов */
    selected?: ListSelectedList
    /** Whether the menu lists are disabled / Отключены ли списки меню */
    disabled?: boolean

    /** Value / Значения */
    /** Menu list at the top of the panel / Список меню в верхней части панели */
    listTop?: NavigationPanelListRecord<NavigationItem>
    /** Menu list at the bottom of the panel / Список меню в нижней части панели */
    listBottom?: NavigationPanelListRecord<NavigationItem>

    /** Own top menu list of the compact view, listTop is used without it / Свой верхний список компактного вида, без него используется listTop */
    listTopCompact?: NavigationPanelListRecord<NavigationItem>
    /** Own bottom menu list of the compact view, listBottom is used without it / Свой нижний список компактного вида, без него используется listBottom */
    listBottomCompact?: NavigationPanelListRecord<NavigationItem>

    /** Key for the label in the data object / Ключ для заголовка в объекте данных */
    keyLabel?: string
    /** Key for the value in the data object / Ключ для значения в объекте данных */
    keyValue?: string

    /** Style / Стили */
    /** HTML tag of the panel / HTML-тег панели */
    tag?: 'nav' | 'div' | 'aside' | string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type NavigationPanelProps = NavigationPanelPropsBasic & NavigationPanelPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsNavigationPanel = {
  menu: undefined,
  selected: undefined,
  keyLabel: 'label',
  keyValue: 'value',
  tag: 'nav',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
