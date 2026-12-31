<script setup lang="ts">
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
  sectionsListTop,
  sectionsListBottom
} = useCmsSections()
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
      @update:compact="toggleNavigationCompact"
    />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
