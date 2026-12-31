import { ref, type Ref } from 'vue'
import { executeUseLocal } from '@dxtmisha/functional'

/**
 * Return contract for `useCmsNavigation` /
 * Возвращаемый контракт `useCmsNavigation`
 */
export interface UseCmsNavigationReturn {
  /** Currently selected navigation item key / Ключ текущего выбранного пункта навигации */
  navigationSelected: Ref<string | undefined>
  /** Compact rail view state (mutable externally) / Состояние компактного режима панели (изменяется извне) */
  navigationCompact: Ref<boolean>
  /** Mobile drawer open state (mutable externally) / Состояние открытия мобильного меню (изменяется извне) */
  navigationOpen: Ref<boolean>
  /** Resets navigation reactive state to defaults / Сбрасывает реактивное состояние навигации к значениям по умолчанию */
  resetNavigation(): void
  /** Toggles or explicitly sets compact navigation panel view / Переключает или явно задаёт компактный режим панели */
  toggleNavigationCompact(value?: unknown): void
  /** Toggles or explicitly sets mobile navigation drawer open state / Переключает или явно задаёт состояние открытия мобильного меню */
  toggleNavigationOpen(value?: unknown): void
}

/** Internal request-scoped singleton managing CMS side navigation state / Внутренний изолированный по области видимости синглтон состояния боковой навигации CMS */
const useCmsNavigationItem = /* #__PURE__ */ executeUseLocal((): UseCmsNavigationReturn => {
  const selected = ref<string | undefined>(undefined)
  const compact = ref<boolean>(false)
  const open = ref<boolean>(false)

  /**
   * Resets all navigation panel state refs to their default values.
   *
   * Сбрасывает все реактивные состояния панели навигации к значениям по умолчанию.
   */
  const reset = (): void => {
    selected.value = undefined
    compact.value = false
    open.value = false
  }

  /**
   * Toggles or explicitly sets compact navigation panel view.
   *
   * Переключает или явно задаёт компактный режим панели навигации.
   * @param value Optional explicit compact state / Необязательное явное состояние компактного режима
   */
  const toggleCompact = (value?: unknown): void => {
    compact.value = typeof value === 'boolean' ? value : !compact.value
  }

  /**
   * Toggles or explicitly sets mobile navigation drawer open state.
   *
   * Переключает или явно задаёт состояние открытия мобильного меню навигации.
   * @param value Optional explicit open state / Необязательное явное состояние открытия
   */
  const toggleOpen = (value?: unknown): void => {
    open.value = typeof value === 'boolean' ? value : !open.value
  }

  return {
    navigationSelected: selected,
    navigationCompact: compact,
    navigationOpen: open,
    resetNavigation: reset,
    toggleNavigationCompact: toggleCompact,
    toggleNavigationOpen: toggleOpen
  }
})

/**
 * Scope-isolated reactive composable (`executeUseLocal`) managing CMS side navigation
 * panel state (`navigationSelected`, `navigationCompact`, `navigationOpen`) and toggle helpers
 * for desktop compact mode and mobile drawer visibility.
 *
 * Изолированный по области видимости реактивный composable (`executeUseLocal`) для управления
 * состоянием панели боковой навигации CMS (`navigationSelected`, `navigationCompact`, `navigationOpen`)
 * и переключением компактного режима и мобильного меню.
 * @returns Reactive navigation panel state and toggle helpers / Реактивное состояние панели навигации и хелперы переключения
 */
export const useCmsNavigation = (): ReturnType<typeof useCmsNavigationItem> => useCmsNavigationItem()
