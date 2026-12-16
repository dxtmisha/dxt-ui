<script setup lang="ts">
import {
  CmsAuthorizationFormDefaults,
  type CmsAuthorizationFormEmits,
  type CmsAuthorizationFormProps,
  type CmsAuthorizationFormSlots
} from './types'

defineOptions({
  name: 'CmsAuthorizationForm'
})

withDefaults(defineProps<CmsAuthorizationFormProps>(), CmsAuthorizationFormDefaults)
defineEmits<CmsAuthorizationFormEmits>()
defineSlots<CmsAuthorizationFormSlots>()
</script>

<template>
  <div class="cms-authorization-form"></div>
</template>

<style lang="scss">
.cms-authorization-form {
  // Your styles here
}
</style>
