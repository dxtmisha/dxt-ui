<script setup lang="ts">
import { useSlots, watch } from 'vue'
import { ComponentStorageOutlet } from '@dxtmisha/functional'

import { useCmsNavigation } from '../../composables/useCmsNavigation'
import { useCmsSections } from '../../composables/useCmsSections'

import type { CmsNavigationClickValue } from '../../types/cmsNavigationTypes'
import {
  CmsNavigationDefaults,
  type CmsNavigationEmits,
  type CmsNavigationExpose,
  type CmsNavigationProps,
  type CmsNavigationSlots
} from './types'

defineOptions({
  name: 'CmsNavigation'
})

const props = withDefaults(defineProps<CmsNavigationProps>(), CmsNavigationDefaults)
const emit = defineEmits<CmsNavigationEmits>()
defineSlots<CmsNavigationSlots>()

const slots = useSlots()

const {
  navigationSelected,
  navigationCompact,
  navigationMenu,
  navigationDisabled,
  openNavigationMenu,
  closeNavigationMenu,
  toggleNavigationCompact,
  setNavigationCompact,
  toNavigationSlotProps
} = useCmsNavigation()

const {
  sectionsListTop,
  sectionsListBottom
} = useCmsSections()

watch(
  () => props.selected,
  (value) => {
    if (value !== undefined) {
      navigationSelected.value = value
    }
  },
  { immediate: true }
)

watch(
  () => props.compact,
  (value) => {
    if (value !== undefined) {
      navigationCompact.value = value
    }
  },
  { immediate: true }
)

watch(
  () => props.menu,
  (value) => {
    if (value !== undefined) {
      navigationMenu.value = value
    }
  },
  { immediate: true }
)

watch(
  () => props.disabled,
  (value) => {
    if (value !== undefined) {
      navigationDisabled.value = value
    }
  },
  { immediate: true }
)

/**
 * Handles navigation item clicks from `navigation-panel`.
 *
 * Обрабатывает клик по пункту меню из `navigation-panel`.
 * @param event Native mouse click event / Нативное событие клика мыши
 * @param value Clicked item payload / Данные нажатого пункта
 */
const onClick = (event: MouseEvent, value: CmsNavigationClickValue): void => {
  if (navigationDisabled.value) {
    return
  }

  emit('click', event, value)
  emit('clickLite', value)
}

/**
 * Synchronizes compact mode changes from `navigation-panel` back into `useCmsNavigation`.
 *
 * Синхронизирует изменения компактного режима из `navigation-panel` в `useCmsNavigation`.
 * @param value New compact state / Новое состояние компактного режима
 */
const onUpdateCompact = (value: boolean): void => {
  setNavigationCompact(value)
  emit('update:compact', value)
  emit('update:modelCompact', value)
}

/**
 * Synchronizes active additional menu changes from `navigation-panel` back into `useCmsNavigation`.
 *
 * Синхронизирует изменения активного дополнительного меню из `navigation-panel` в `useCmsNavigation`.
 * @param value New active menu slot name / Новое имя активного слота меню
 */
const onUpdateMenu = (value: string | undefined): void => {
  navigationMenu.value = value
  emit('update:menu', value)
  emit('update:modelMenu', value)
}

defineExpose<CmsNavigationExpose>({
  openMenu: openNavigationMenu,
  closeMenu: closeNavigationMenu,
  toggle: toggleNavigationCompact,
  setCompact: setNavigationCompact
})
</script>

<template>
  <ComponentStorageOutlet
    name="navigation-panel"
    class="cms-navigation"
    :props="{
      listTop: sectionsListTop,
      listBottom: sectionsListBottom,
      selected: navigationSelected,
      compact: navigationCompact,
      adaptive,
      menu: navigationMenu,
      disabled: navigationDisabled,
      tag
    }"
    @click="onClick"
    @update:compact="onUpdateCompact"
    @update:menu="onUpdateMenu"
  >
    <template
      v-for="(_, slotName) in slots"
      :key="slotName"
      #[slotName]="slotProps"
    >
      <slot
        :name="slotName"
        v-bind="toNavigationSlotProps(slotProps)"
      />
    </template>
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
