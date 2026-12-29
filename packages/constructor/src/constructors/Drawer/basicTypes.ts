import type { ConstrBind } from '@dxtmisha/functional'

import type { DrawerPropsBasic } from './props'

/** Side from which the drawer panel slides in / Сторона, с которой выезжает панель Drawer */
export type DrawerPosition = 'right' | 'left' | 'top' | 'bottom'

/** Component map for including the Drawer component / Карта компонентов для подключения компонента Drawer */
export type DrawerComponentInclude = {
  /** Drawer component configuration / Конфигурация компонента Drawer */
  drawer?: object
}

/** Props used to configure an embedded Drawer / Свойства для настройки встроенного Drawer */
export type DrawerPropsInclude<
  Drawer extends DrawerPropsBasic = DrawerPropsBasic
> = {
  /** Additional attributes for Drawer / Дополнительные атрибуты для Drawer */
  drawerAttrs?: ConstrBind<Drawer>
}
