import { ref, type Ref } from 'vue'
import { executeUseLocal, type ListSelectedList } from '@dxtmisha/functional'
import { isFunction, isString } from '@dxtmisha/functional-basic'

import type { CmsNavigationSlotProps } from '../types/cmsNavigationTypes'

/**
 * Return contract for `useCmsNavigation` /
 * Возвращаемый контракт `useCmsNavigation`
 */
export interface UseCmsNavigationReturn {
  /** Currently selected navigation item value(s) / Текущее выбранное значение(я) пункта навигации */
  navigationSelected: Ref<ListSelectedList | undefined>
  /** Compact rail view state (mutable externally) / Состояние компактного режима панели (изменяется извне) */
  navigationCompact: Ref<boolean>
  /** Currently open additional menu slot name (mutable externally) / Имя открытого дополнительного меню (изменяется извне) */
  navigationMenu: Ref<string | undefined>
  /** Disables all navigation items / Отключает все пункты навигации */
  navigationDisabled: Ref<boolean>
  /** Opens an additional menu by slot name / Открывает дополнительное меню по имени слота */
  openNavigationMenu(menu: string): void
  /** Closes the currently open additional menu / Закрывает текущее открытое дополнительное меню */
  closeNavigationMenu(): void
  /** Toggles between full and compact navigation panel views / Переключает полный и компактный режимы панели */
  toggleNavigationCompact(): void
  /** Explicitly sets compact or full navigation panel view / Явно устанавливает компактный или полный режим панели */
  setNavigationCompact(compact: boolean): void
  /** Normalizes scoped slot props from `ComponentStorageOutlet` / Нормализует свойства слотов из `ComponentStorageOutlet` */
  toNavigationSlotProps(rawProps?: Record<string, unknown>): CmsNavigationSlotProps
  /** Resets navigation reactive state to defaults / Сбрасывает реактивное состояние навигации к значениям по умолчанию */
  resetNavigation(): void
}

/** Internal request-scoped singleton managing CMS side navigation state / Внутренний изолированный по области видимости синглтон состояния боковой навигации CMS */
const useCmsNavigationItem = /* #__PURE__ */ executeUseLocal((): UseCmsNavigationReturn => {
  const selected = ref<ListSelectedList | undefined>(undefined)
  const compact = ref<boolean>(false)
  const menu = ref<string | undefined>(undefined)
  const disabled = ref<boolean>(false)

  /**
   * Opens an additional menu by slot name.
   *
   * Открывает дополнительное меню по имени слота.
   * @param nextMenu Slot name / Имя слота
   */
  const openMenu = (nextMenu: string): void => {
    menu.value = nextMenu
  }

  /**
   * Closes the currently open additional menu.
   *
   * Закрывает текущее открытое дополнительное меню.
   */
  const closeMenu = (): void => {
    menu.value = undefined
  }

  /**
   * Toggles between full and compact navigation panel views.
   *
   * Переключает полный и компактный режимы панели навигации.
   */
  const toggle = (): void => {
    compact.value = !compact.value
  }

  /**
   * Explicitly sets compact or full navigation panel view.
   *
   * Явно устанавливает компактный или полный режим панели навигации.
   * @param nextCompact Compact mode flag / Флаг компактного режима
   */
  const setCompact = (nextCompact: boolean): void => {
    compact.value = nextCompact
  }

  /**
   * Normalizes scoped slot props forwarded from `ComponentStorageOutlet` into `CmsNavigationSlotProps`.
   *
   * Нормализует свойства слота из `ComponentStorageOutlet` к типу `CmsNavigationSlotProps`.
   * @param rawProps Raw scoped slot props / Исходные свойства слота
   * @returns Typed navigation slot props / Типизированные свойства слота навигации
   */
  const toSlotProps = (rawProps?: Record<string, unknown>): CmsNavigationSlotProps => {
    const source = rawProps ?? {}

    return {
      compact: typeof source.compact === 'boolean' ? source.compact : compact.value,
      menu: isString(source.menu) ? source.menu : menu.value,
      openMenu: isFunction(source.openMenu) ? source.openMenu as (menu: string) => void : openMenu,
      closeMenu: isFunction(source.closeMenu) ? source.closeMenu as () => void : closeMenu,
      toggle: isFunction(source.toggle) ? source.toggle as () => void : toggle,
      setCompact: isFunction(source.setCompact) ? source.setCompact as (compact: boolean) => void : setCompact
    }
  }

  /**
   * Resets all navigation panel state refs to their default values.
   *
   * Сбрасывает все реактивные состояния панели навигации к значениям по умолчанию.
   */
  const reset = (): void => {
    selected.value = undefined
    compact.value = false
    menu.value = undefined
    disabled.value = false
  }

  return {
    navigationSelected: selected,
    navigationCompact: compact,
    navigationMenu: menu,
    navigationDisabled: disabled,
    openNavigationMenu: openMenu,
    closeNavigationMenu: closeMenu,
    toggleNavigationCompact: toggle,
    setNavigationCompact: setCompact,
    toNavigationSlotProps: toSlotProps,
    resetNavigation: reset
  }
})

/**
 * Scope-isolated reactive composable (`executeUseLocal`) managing CMS side navigation
 * panel state (`navigationCompact`, `navigationMenu`, `navigationSelected`, `navigationDisabled`)
 * and control actions. For navigation lists from `Registry`, use `useCmsNavigationList`.
 *
 * Изолированный по области видимости реактивный composable (`executeUseLocal`) для управления
 * состоянием панели боковой навигации CMS (`navigationCompact`, `navigationMenu`,
 * `navigationSelected`, `navigationDisabled`) и методами управления. Для работы со списками
 * из `Registry` используйте `useCmsNavigationList`.
 * @returns Reactive navigation panel state and control handlers / Реактивное состояние панели навигации и обработчики управления
 */
export const useCmsNavigation = (): ReturnType<typeof useCmsNavigationItem> => useCmsNavigationItem()
