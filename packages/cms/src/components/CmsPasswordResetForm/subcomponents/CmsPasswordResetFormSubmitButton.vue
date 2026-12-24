<script setup lang="ts">
import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

defineOptions({
  name: 'CmsPasswordResetFormSubmitButton'
})

defineProps<{
  /** Localized submit button label / Локализованная подпись кнопки отправки */
  label: string
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
</script>

<template>
  <CmsComponentOutlet
    name="button"
    class="cms-password-reset-actions__submit"
    :props="{
      type: 'submit',
      label,
      loading: passwordResetFormLoading
    }"
  />
</template>

<style lang="scss"></style>
