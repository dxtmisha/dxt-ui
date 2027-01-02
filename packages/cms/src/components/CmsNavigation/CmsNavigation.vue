<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { ComponentStorageOutlet } from '@dxtmisha/functional'

import { useCmsNavigation } from '../../composables/useCmsNavigation'
import { useCmsSections } from '../../composables/useCmsSections'

import {
  CmsNavigationDefaults,
  type CmsNavigationEmits,
  type CmsNavigationProps,
  type CmsNavigationSlots
} from './types'

defineOptions({
  name: 'CmsNavigation'
})

withDefaults(defineProps<CmsNavigationProps>(), CmsNavigationDefaults)
defineEmits<CmsNavigationEmits>()
defineSlots<CmsNavigationSlots>()

const {
  navigationSelected,
  navigationCompact,
  navigationOpen,
  toggleNavigationCompact,
  toggleNavigationOpen
} = useCmsNavigation()

const {
  sectionsTopEntries,
  sectionsBottomEntries,
  sectionsListTop,
  sectionsListBottom
} = useCmsSections()

/** Current route, absent when the component is used without a router / Текущий маршрут, отсутствует при использовании компонента без роутера */
const route = useRoute()

// Highlights the section of the opened page, also after a direct visit by its address
watch(
  () => route?.matched,
  (matched) => {
    const entries = [...sectionsTopEntries.value, ...sectionsBottomEntries.value]
    // A nested page belongs to the section of its closest parent route
    const entry = [...(matched ?? [])]
      .reverse()
      .map(record => entries.find(item => (item.data?.name || item.id) === record.name))
      .find(Boolean)

    if (entry) {
      navigationSelected.value = String(entry.data?.value ?? entry.id)
    }
  },
  { immediate: true }
)
</script>

<template>
  <ComponentStorageOutlet
    name="sidebar-navigation"
    class="cms-navigation"
    :props="{
      open: navigationOpen
    }"
    @update:open="toggleNavigationOpen"
  >
    <ComponentStorageOutlet
      name="navigation-panel"
      class="cms-navigation__panel"
      :props="{
        listTop: sectionsListTop,
        listBottom: sectionsListBottom,
        selected: navigationSelected,
        compact: navigationCompact,
        tag: 'nav'
      }"
      @click="toggleNavigationOpen(false)"
      @click-to="toggleNavigationOpen(false)"
      @update:compact="toggleNavigationCompact"
    />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
