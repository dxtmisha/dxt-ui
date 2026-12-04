import { ref } from 'vue'
import { executeUseLocal, useSessionRef } from '@dxtmisha/functional'

/**
 * Logic for managing the visibility of wiki properties.
 *
 * Логика управления видимостью свойств вики.
 */
const item = /* #__PURE__ */ executeUseLocal(() => {
  /** Visibility state / Состояние видимости */
  const hide = useSessionRef<boolean>('--dxt-text-wiki-page-hide', true)

  /** Hidden component names / Имена скрытых компонентов */
  const hiddenComponents = ref<string[]>([])

  return {
    /** Visibility state / Состояние видимости */
    hide,

    /** Hidden component names / Имена скрытых компонентов */
    hiddenComponents,

    /**
     * Checks if a component is marked as hidden.
     *
     * Проверяет, помечен ли компонент как скрытый.
     * @param name component name / имя компонента
     * @returns true if hidden / true, если скрыт
     */
    isHiddenComponent: (name: string): boolean => hiddenComponents.value.includes(name),

    /**
     * Registers a component name as hidden.
     *
     * Регистрирует имя компонента как скрытое.
     * @param name component name / имя компонента
     */
    addHiddenComponent: (name: string): void => {
      if (!hiddenComponents.value.includes(name)) {
        hiddenComponents.value = [...hiddenComponents.value, name]
      }
    },

    /**
     * Set the visibility state.
     *
     * Установить состояние видимости.
     * @param value hide value / значение скрытия
     */
    setHide: (value: boolean): void => {
      hide.value = value
    },

    /**
     * Toggle the visibility state.
     *
     * Переключить состояние видимости.
     */
    toggleHide: (): void => {
      hide.value = !hide.value
    }
  }
})

/**
 * Composable for managing the visibility of wiki properties.
 *
 * Композиция для управления видимостью свойств вики.
 */
export const useWikiPropsHide = () => item()
