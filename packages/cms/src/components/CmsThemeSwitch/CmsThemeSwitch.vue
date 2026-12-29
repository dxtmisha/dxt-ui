<script setup lang="ts">
import { computed } from 'vue'
import { useMountedRef, useTranslateRef } from '@dxtmisha/functional'

import { CmsIcon } from '../../classes/CmsIcon'
import { useCmsTheme } from '../../composables/useCmsTheme'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'

import { CmsTheme } from '../../types/cmsThemeTypes'
import {
  CmsThemeSwitchDefaults,
  type CmsThemeSwitchEmits,
  type CmsThemeSwitchProps,
  type CmsThemeSwitchSlots
} from './types'

defineOptions({
  name: 'CmsThemeSwitch'
})

const props = withDefaults(defineProps<CmsThemeSwitchProps>(), CmsThemeSwitchDefaults)
const emit = defineEmits<CmsThemeSwitchEmits>()
defineSlots<CmsThemeSwitchSlots>()

const {
  theme,
  themeList,
  isThemeAvailable,
  setTheme
} = useCmsTheme()

/** Client mount flag preventing SSR hydration mismatches with persisted localStorage theme / Флаг монтирования на клиенте для исключения SSR-рассинхронизации с темой из localStorage */
const isClientMounted = useMountedRef()

/** SSR-safe selected theme matching server default until client mount / SSR-безопасная выбранная тема, совпадающая с сервером до монтирования на клиенте */
const selectedTheme = computed<CmsTheme>(() => isClientMounted.value ? theme.value : CmsTheme.auto)

/** Reactive translations for theme switcher labels and ARIA name / Реактивные переводы подписей переключателя темы и ARIA-имени */
const translate = useTranslateRef([
  'cms-theme-aria',
  'cms-theme-auto',
  'cms-theme-light',
  'cms-theme-dark'
] as const)

/**
 * Resolves the localized label for a theme mode.
 *
 * Возвращает локализованную подпись для режима темы.
 * @param mode Theme mode / Режим темы
 * @returns Localized label / Локализованная подпись
 */
const getThemeLabel = (mode: CmsTheme): string => {
  switch (mode) {
    case CmsTheme.light:
      return translate.value['cms-theme-light']
    case CmsTheme.dark:
      return translate.value['cms-theme-dark']
    default:
      return translate.value['cms-theme-auto']
  }
}

/**
 * Resolves the icon name for a theme mode.
 *
 * Возвращает имя иконки для режима темы.
 * @param mode Theme mode / Режим темы
 * @returns Icon name / Имя иконки
 */
const getThemeIcon = (mode: CmsTheme): string => {
  switch (mode) {
    case CmsTheme.light:
      return CmsIcon.get('theme-light')
    case CmsTheme.dark:
      return CmsIcon.get('theme-dark')
    default:
      return CmsIcon.get('theme-auto')
  }
}

/** Localized icon-only theme switcher items / Локализованные иконочные элементы переключателя темы */
const optionList = computed(() => themeList.map((mode) => {
  const label = getThemeLabel(mode)

  return {
    label,
    'value': mode,
    'icon': getThemeIcon(mode),
    'aria-label': label,
    'title': label,
    'disabled': props.disabled
  }
}))

/**
 * Handles theme selection changes from the segmented control.
 *
 * Обрабатывает изменение выбранной темы из сегментного переключателя.
 * @param value Selected value emitted by `segment-control-icon` / Выбранное значение из `segment-control-icon`
 */
const onUpdateSelected = (value: unknown): void => {
  if (props.disabled) {
    return
  }

  const previousTheme = theme.value
  setTheme(value)

  if (theme.value !== previousTheme) {
    emit('change', theme.value)
  }
}
</script>

<template>
  <CmsComponentOutlet
    v-if="isThemeAvailable"
    name="cell-compact"
    class="cms-theme-switch"
    :props="{
      label: translate['cms-theme-aria']
    }"
  >
    <template #trailing>
      <CmsComponentOutlet
        name="segment-control-icon"
        class="cms-theme-switch__control"
        :aria-label="translate['cms-theme-aria']"
        :props="{
          selected: selectedTheme,
          list: optionList
        }"
        @update:selected="onUpdateSelected"
      />
    </template>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
