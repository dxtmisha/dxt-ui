import type { ConstrBind } from '@dxtmisha/functional'
import type { NavigationListPropsBasic } from './props'

/** Component map for including NavigationList / Карта компонентов для подключения NavigationList */
export type NavigationListComponentInclude = {
  /** Component object / Объект компонента */
  navigationList?: object
}

/** Props interface for components including NavigationList / Интерфейс свойств для компонентов, включающих NavigationList */
export type NavigationListPropsInclude<
  NavigationList extends NavigationListPropsBasic = NavigationListPropsBasic
> = {
  /** Component attributes / Атрибуты компонента */
  navigationListAttrs?: ConstrBind<NavigationList>
}
