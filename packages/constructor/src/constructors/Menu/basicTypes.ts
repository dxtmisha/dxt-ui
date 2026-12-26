import type { Ref } from 'vue'
import type { ConstrBind, NumberOrStringOrBoolean } from '@dxtmisha/functional'
import type { ComponentIncludeExposeItem } from '../../types/componentInclude'
import type { WindowControlItem } from '../Window'

import type { ListSlotsInclude } from '../List'
import type { MenuExpose } from './types'
import type { MenuPropsBasic } from './props'

/** Basic control for the menu/ Базовое управление для меню */
export type MenuControlBasic
  = ListSlotsInclude
    & {
      /** Current loading state/ Текущее состояние загрузки */
      loading: Ref<boolean>

      /** Switches to the previous item/ Переключает на предыдущий элемент */
      previous(): NumberOrStringOrBoolean | undefined
      /** Switches to the next item/ Переключает на следующий элемент */
      next(): NumberOrStringOrBoolean | undefined
    }

/** Menu control item combining basic menu and window controls/ Элемент управления меню, сочетающий базовые элементы управления меню и окна */
export type MenuControlItem
  = MenuControlBasic
    & WindowControlItem

/** Interface for describing which components need to be connected for Menu work/ Интерфейс для описания, какие компоненты надо подключить для работы Menu */
export type MenuComponentInclude = {
  /** Menu component configuration/ Конфигурация компонента меню */
  menu?: object
}

/** Methods exposed by all menu variants / Методы, предоставляемые всеми вариантами меню */
export const MENU_EXPOSE_ITEMS: readonly ComponentIncludeExposeItem[] = [
  { name: 'getId' },
  { name: 'getOpen', type: 'boolean' },
  { name: 'getControl' },

  { name: 'setOpen' },
  { name: 'toOpen' },
  { name: 'toClose' },
  { name: 'toggle' },

  { name: 'isSelected', type: 'boolean' },
  { name: 'getSelectedList' },
  { name: 'getSelectedNames' },
  { name: 'getSelectedValues' },

  { name: 'loading', type: 'boolean' },
  { name: 'previous' },
  { name: 'next' }
]

/** Type for menu expose functionality/ Тип для функциональности экспорта меню */
export interface MenuExposeInclude extends MenuExpose {
  /** Reference to the menu element/ Ссылка на элемент меню */
  getMenuElement(): Ref<ConstrBind<MenuExpose> | undefined>
}

export type MenuSlotInclude = {
  /** Title slot for window title/ Слот заголовка для заголовка окна */
  title?(props: MenuControlItem): any

  /** Footer slot for window bottom/ Слот подвала для низа окна */
  footer?(props: MenuControlItem): any

  /** Context slot for top area / Слот контекстной области сверху */
  contextTop?(props: MenuControlItem): any

  /** Context slot for bottom area / Слот контекстной области снизу */
  contextBottom?(props: MenuControlItem): any
}

/** Interface for menu include props/ Интерфейс для свойств включения меню */
export type MenuPropsInclude<Menu extends MenuPropsBasic = MenuPropsBasic> = {
  /** Whether the menu is disabled/ Отключено ли меню */
  disabled?: boolean
  /** Disable returning focus to the control element on close / Отключить возврат фокуса на элемент управления при закрытии */
  disableFocusReturn?: boolean
  /** Additional attributes for the Menu component/ Дополнительные атрибуты для компонента меню */
  menuAttrs?: ConstrBind<Menu>
}
