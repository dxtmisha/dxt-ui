import type { ConstrBind } from '@dxtmisha/functional'
import type { NavigationRailPropsBasic } from './props'

/**
 * Interface for describing which components need to be connected for NavigationRail work/
 * Интерфейс для описания, какие компоненты надо подключить для работы NavigationRail
 */
export type NavigationRailComponentInclude = {
  /** NavigationRail component configuration/ Конфигурация компонента элемента навигационной панели */
  navigationRail?: object
}

/** Props interface for components including NavigationRail / Интерфейс свойств для компонентов, включающих NavigationRail */
export type NavigationRailPropsInclude<
  NavigationRail extends NavigationRailPropsBasic = NavigationRailPropsBasic
> = {
  /** Component attributes / Атрибуты компонента */
  navigationRailAttrs?: ConstrBind<NavigationRail>
}
