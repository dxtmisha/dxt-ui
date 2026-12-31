import type { VNode } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'

import type {
  CmsNavigationAdaptive,
  CmsNavigationClickValue,
  CmsNavigationSlotProps
} from '../../types/cmsNavigationTypes'

/**
 * Emitted events for `CmsNavigation` /
 * События, генерируемые `CmsNavigation`
 */
export type CmsNavigationEmits = {
  /** Emitted when a menu item is clicked / Событие клика по пункту меню */
  'click': [event: MouseEvent, value: CmsNavigationClickValue]
  /** Lightweight click event with item value / Упрощённое событие клика со значением пункта */
  'clickLite': [value: CmsNavigationClickValue]
  /** Emitted when compact mode changes / Событие изменения компактного режима */
  'update:compact': [value: boolean]
  /** Emitted when compact model changes / Событие изменения модели компактного режима */
  'update:modelCompact': [value: boolean]
  /** Emitted when active additional menu changes / Событие изменения активного дополнительного меню */
  'update:menu': [value: string | undefined]
  /** Emitted when active additional menu model changes / Событие изменения модели дополнительного меню */
  'update:modelMenu': [value: string | undefined]
}

/**
 * Slots supported by `CmsNavigation` /
 * Слоты, поддерживаемые `CmsNavigation`
 */
export interface CmsNavigationSlots {
  /** Content rendered above the navigation lists / Содержимое над списками навигации */
  header?(props: CmsNavigationSlotProps): VNode[]
  /** Content rendered below the navigation lists / Содержимое под списками навигации */
  footer?(props: CmsNavigationSlotProps): VNode[]
  /** Dynamic additional menu slots keyed by `menu` name / Динамические слоты дополнительных меню по имени `menu` */
  [menu: string]: ((props: CmsNavigationSlotProps) => VNode[]) | undefined
}

/**
 * Public exposed API of `CmsNavigation` /
 * Публичное экспортируемое API компонента `CmsNavigation`
 */
export interface CmsNavigationExpose {
  /** Opens an additional menu by slot name / Открывает дополнительное меню по имени слота */
  openMenu(menu: string): void
  /** Closes the active additional menu / Закрывает активное дополнительное меню */
  closeMenu(): void
  /** Toggles compact mode / Переключает компактный режим */
  toggle(): void
  /** Explicitly sets compact mode / Устанавливает компактный режим */
  setCompact(compact: boolean): void
}

/**
 * Input props for `CmsNavigation` /
 * Входные свойства `CmsNavigation`
 */
export interface CmsNavigationProps {
  /** Currently selected navigation item value(s) / Текущее выбранное значение(я) пункта навигации */
  selected?: ListSelectedList
  /** Enables compact rail view / Включает компактный режим панели */
  compact?: boolean
  /** Responsive compact breakpoint mode / Адаптивный режим переключения компактности */
  adaptive?: CmsNavigationAdaptive
  /** Name of the currently open additional menu slot / Имя открытого дополнительного меню */
  menu?: string
  /** Disables all navigation items / Отключает все пункты навигации */
  disabled?: boolean
  /** Root HTML tag passed to `navigation-panel` / Корневой HTML-тег панели навигации */
  tag?: 'nav' | 'div' | 'aside' | string
}

/** Default prop values for `CmsNavigation` / Значения свойств по умолчанию для `CmsNavigation` */
export const CmsNavigationDefaults = {
  tag: 'nav'
} as const satisfies Partial<CmsNavigationProps>
