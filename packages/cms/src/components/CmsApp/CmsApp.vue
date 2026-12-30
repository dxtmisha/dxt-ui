<script setup lang="ts">
import { useCmsUser } from '../../composables/useCmsUser'

import CmsAuthorizationPage from '../../pages/CmsAuthorizationPage.vue'
import CmsMainPage from '../../pages/CmsMainPage.vue'

import {
  CmsAppDefaults,
  type CmsAppEmits,
  type CmsAppProps,
  type CmsAppSlots
} from './types'

defineOptions({
  name: 'CmsApp'
})

withDefaults(defineProps<CmsAppProps>(), CmsAppDefaults)
defineEmits<CmsAppEmits>()
defineSlots<CmsAppSlots>()

const {
  isUserAuthenticated,
  userLoading,
  initUser
} = useCmsUser()

initUser()
</script>

<template>
  <div class="cms-app">
    <slot v-if="isUserAuthenticated">
      <CmsMainPage />
    </slot>
    <CmsAuthorizationPage v-else-if="!userLoading" />
  </div>
</template>

<style lang="scss"></style>
