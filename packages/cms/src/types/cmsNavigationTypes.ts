import type { Component } from 'vue'
import type { RouteRecordRaw, RouteRecordRedirectOption } from 'vue-router'

/**
 * Default registry groups used by `CmsNavigation` /
 * Группы реестра по умолчанию, используемые `CmsNavigation`
 */
export enum CmsNavigationGroup {
  /** Top navigation items group / Группа верхних пунктов навигации */
  top = 'cms:navigation-top',
  /** Bottom navigation items group / Группа нижних пунктов навигации */
  bottom = 'cms:navigation-bottom'
}

/**
 * Responsive compact mode breakpoints supported by the navigation panel /
 * Адаптивные режимы компактного отображения панели навигации
 */
export type CmsNavigationAdaptive =
  | 'compactAlways'
  | 'compactSm'
  | 'compactMd'
  | 'compactLg'
  | 'compactXl'
  | 'compact2xl'
  | 'fullSm'
  | 'fullMd'
  | 'fullLg'
  | 'fullXl'
  | 'full2xl'

/**
 * Data payload stored inside a `RegistryItem` for a CMS navigation entry /
 * Данные записи `RegistryItem` для пункта боковой навигации CMS
 */
export interface CmsNavigationItemData extends Record<string, unknown> {
  /** Display label of the menu item / Отображаемая подпись пункта меню */
  label?: string
  /** Short label used in compact rail mode / Короткая подпись для компактного режима */
  labelShort?: string
  /** Optional item description / Необязательное описание пункта */
  description?: string
  /** Optional item value (defaults to registry entry `id`) / Значение пункта (по умолчанию `id` записи реестра) */
  value?: string | number
  /** Leading icon name or logical CMS icon key / Иконка слева или логический ключ иконки CMS */
  icon?: string
  /** Trailing icon name or logical CMS icon key / Иконка справа или логический ключ иконки CMS */
  iconTrailing?: string
  /** Optional badge value or configuration / Бейдж пункта меню */
  badge?: string | number | Record<string, unknown>
  /** Router target (`to`) / Целевой маршрут (`to`) */
  to?: string | Record<string, unknown>
  /** Route URL path for `vue-router` / Путь маршрута для `vue-router` */
  path?: string
  /** Route name for `vue-router` (defaults to `entry.id`) / Имя маршрута для `vue-router` (по умолчанию `entry.id`) */
  name?: string
  /** Route component or lazy loader for `vue-router` / Компонент маршрута или ленивый загрузчик для `vue-router` */
  component?: Component | (() => Promise<unknown>)
  /** Route redirect target for `vue-router` / Перенаправление маршрута для `vue-router` */
  redirect?: RouteRecordRedirectOption
  /** Route metadata for `vue-router` / Метаданные маршрута для `vue-router` */
  meta?: Record<string, unknown>
  /** Nested child routes for `vue-router` / Вложенные дочерние маршруты для `vue-router` */
  children?: RouteRecordRaw[]
  /** Anchor URL (`href`) / URL-ссылка (`href`) */
  href?: string
  /** Disables the menu item / Отключает пункт меню */
  disabled?: boolean
  /** Renders a divider under the item / Отображает разделитель */
  divider?: boolean
  /** Additional custom detail payload / Дополнительные пользовательские данные */
  detail?: Record<string, unknown>
  /** Optional item click callback / Необязательный обработчик клика по пункту */
  onClick?: (event: MouseEvent, value?: CmsNavigationClickValue) => void
}

/**
 * Normalized navigation item passed to the `navigation-panel` UI component /
 * Нормализованный пункт меню, передаваемый в UI-компонент `navigation-panel`
 */
export interface CmsNavigationItemRecord extends CmsNavigationItemData {
  /** Resolved item label / Разрешённая подпись пункта */
  label: string
  /** Resolved item value / Разрешённое значение пункта */
  value: string | number
}

/**
 * Payload emitted on navigation item clicks /
 * Данные события клика по пункту навигации
 */
export interface CmsNavigationClickValue {
  /** Event type / Тип события */
  type: string
  /** Clicked item value / Значение нажатого пункта */
  value: unknown
  /** Additional item detail payload / Дополнительные данные пункта */
  detail?: Record<string, unknown>
}

/**
 * Scoped slot properties forwarded from the underlying `navigation-panel` /
 * Свойства слотов, пробрасываемые из базового компонента `navigation-panel`
 */
export interface CmsNavigationSlotProps {
  /** Whether compact mode is active / Активен ли компактный режим */
  compact: boolean
  /** Currently open additional menu slot name / Имя открытого дополнительного меню */
  menu?: string
  /** Opens an additional menu by slot name / Открывает дополнительное меню по имени слота */
  openMenu: (menu: string) => void
  /** Closes the active additional menu / Закрывает активное дополнительное меню */
  closeMenu: () => void
  /** Toggles compact mode / Переключает компактный режим */
  toggle: () => void
  /** Explicitly sets compact mode / Устанавливает компактный режим */
  setCompact: (compact: boolean) => void
}
