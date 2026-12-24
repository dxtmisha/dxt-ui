<script setup lang="ts">
import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

defineOptions({
  name: 'CmsPasswordResetFormError'
})

defineProps<{
  /** Localized error message text / Локализованный текст сообщения об ошибке */
  label?: string
}>()
</script>

<template>
  <CmsComponentOutlet
    v-if="label"
    name="alert-error"
    class="cms-password-reset-form__error"
    role="alert"
    aria-live="polite"
    :props="{
      label
    }"
  />
</template>

<style lang="scss"></style>
