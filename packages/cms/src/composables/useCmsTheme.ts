import { computed, onScopeDispose, ref, watch, type ComputedRef, type Ref } from 'vue'
import { executeUseLocal, useStorageRef } from '@dxtmisha/functional'
import { getSelectedByList, GlobalServer, isDomRuntime } from '@dxtmisha/functional-basic'

import { getCmsThemeDarkClass } from '../functions/getCmsThemeDarkClass'
import { CMS_DEFAULT_DESIGN, CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import { CmsGlobalKey } from '../types/cmsInitTypes'
import { CmsTheme, type CmsThemeResolved } from '../types/cmsThemeTypes'

/** Default `localStorage` key storing the selected CMS theme / Ключ `localStorage` по умолчанию для выбранной темы CMS */
export const CMS_THEME_STORAGE_KEY = 'cms-theme'

/** Default dark theme CSS class toggled on `document.documentElement` / CSS-класс тёмной темы по умолчанию на `document.documentElement` */
export const CMS_THEME_DARK_CLASS = `${CMS_DEFAULT_DESIGN}-dark`

/** Ordered list of supported CMS theme modes / Упорядоченный список поддерживаемых режимов темы CMS */
export const CMS_THEME_LIST: readonly CmsTheme[] = [
  CmsTheme.auto,
  CmsTheme.light,
  CmsTheme.dark
] as const

/** Media query detecting OS dark color scheme preference / Медиа-запрос определения тёмной системной темы */
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

/** Return contract for `useCmsTheme` / Возвращаемый контракт `useCmsTheme` */
export interface UseCmsThemeReturn {
  /** Persisted selected theme mode (`auto`, `light`, or `dark`) / Сохранённый режим темы (`auto`, `light` или `dark`) */
  theme: Ref<CmsTheme>
  /** Ordered list of available theme modes / Упорядоченный список доступных режимов темы */
  themeList: readonly CmsTheme[]
  /** Effective resolved theme (`light` or `dark`) / Итоговая применённая тема (`light` или `dark`) */
  resolvedTheme: ComputedRef<CmsThemeResolved>
  /** Whether the active resolved theme is dark / Активна ли сейчас тёмная тема */
  isDarkTheme: ComputedRef<boolean>
  /** Whether theme switching is enabled in global settings / Отображается ли выбор темы согласно глобальным настройкам */
  isThemeAvailable: boolean
  /** Resolved CSS class name toggled for dark mode / Итоговое имя CSS-класса для тёмной темы */
  themeDarkClass: string
  /** Updates the selected theme mode and applies it to the document / Обновляет режим темы и применяет его к документу */
  setTheme(value: unknown): void
}

/** Internal request-scoped singleton managing CMS color theme state / Внутренний изолированный по области видимости синглтон управления темой CMS */
const useCmsThemeItem = /* #__PURE__ */ executeUseLocal((): UseCmsThemeReturn => {
  const isThemeAvailable = GlobalServer.get(CmsGlobalKey.themeSwitch, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.themeSwitch])
  const themeDarkClass = getCmsThemeDarkClass()

  /** Persisted selected theme mode / Сохранённый режим темы */
  const storedTheme = useStorageRef<CmsTheme>(CMS_THEME_STORAGE_KEY, CmsTheme.auto)

  /** Current OS dark preference state / Текущее состояние тёмной темы ОС */
  const systemDark = ref<boolean>(false)

  if (
    isDomRuntime()
    && typeof window.matchMedia === 'function'
  ) {
    const mediaQueryList = window.matchMedia(DARK_MEDIA_QUERY)
    systemDark.value = mediaQueryList.matches

    const handleSystemThemeChange = (event: MediaQueryListEvent): void => {
      systemDark.value = event.matches
    }

    mediaQueryList.addEventListener('change', handleSystemThemeChange)
    onScopeDispose(() => {
      mediaQueryList.removeEventListener('change', handleSystemThemeChange)
    })
  }

  /** Normalized selected theme falling back to `auto` on invalid stored values / Нормализованная выбранная тема с откатом к `auto` */
  const theme = computed<CmsTheme>({
    get: () => getSelectedByList(storedTheme.value, CMS_THEME_LIST) ?? CmsTheme.auto,
    set: (nextTheme: CmsTheme) => {
      storedTheme.value = nextTheme
    }
  })

  /** Effective resolved theme (`light` or `dark`) / Итоговая применённая тема (`light` или `dark`) */
  const resolvedTheme = computed<CmsThemeResolved>(() => {
    if (theme.value === CmsTheme.dark) {
      return CmsTheme.dark
    }

    if (theme.value === CmsTheme.light) {
      return CmsTheme.light
    }

    return systemDark.value ? CmsTheme.dark : CmsTheme.light
  })

  /** Whether the resolved theme is dark / Является ли итоговая тема тёмной */
  const isDarkTheme = computed<boolean>(() => resolvedTheme.value === CmsTheme.dark)

  /**
   * Updates the selected theme mode when the provided value is valid.
   *
   * Обновляет выбранный режим темы, если переданное значение корректно.
   * @param value Raw theme value / Исходное значение темы
   */
  const setTheme = (value: unknown): void => {
    const nextTheme = getSelectedByList(value, CMS_THEME_LIST)

    if (nextTheme && nextTheme !== theme.value) {
      theme.value = nextTheme
    }
  }

  /**
   * Applies the dark theme CSS class to `document.documentElement` in browser runtimes.
   *
   * Применяет CSS-класс тёмной темы к `document.documentElement` в браузерном окружении.
   * @param isDark Whether dark mode should be active / Должна ли быть активна тёмная тема
   */
  const applyDocumentTheme = (isDark: boolean): void => {
    if (!isDomRuntime()) {
      return
    }

    document.documentElement.classList.toggle(themeDarkClass, isDark)
  }

  watch(isDarkTheme, applyDocumentTheme, { immediate: true })

  return {
    theme,
    themeList: CMS_THEME_LIST,
    resolvedTheme,
    isDarkTheme,
    isThemeAvailable,
    themeDarkClass,
    setTheme
  }
})

/**
 * Scope-isolated reactive composable managing CMS color theme (`auto`, `light`, `dark`),
 * persisted in `localStorage` via `useStorageRef`, synchronized with OS `prefers-color-scheme`,
 * and applied to `document.documentElement` via the `d1-dark` class.
 *
 * Изолированный по области видимости реактивный composable для управления темой CMS (`auto`, `light`, `dark`),
 * с сохранением в `localStorage` через `useStorageRef`, синхронизацией с системной темой ОС
 * и применением класса `d1-dark` к `document.documentElement`.
 * @returns Reactive theme state and updater / Реактивное состояние темы и метод переключения
 */
export const useCmsTheme = (): ReturnType<typeof useCmsThemeItem> => useCmsThemeItem()
