<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

defineOptions({
  name: 'CmsPasswordResetSubmitButton'
})

const {
  passwordResetFormLoading,
  isPasswordResetFormRequestStep,
  isPasswordResetFormVerifyStep
} = useCmsPasswordResetForm()

/** Reactive translations for step submit button labels / Реактивные переводы подписей кнопки отправки шагов */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-submit_verify',
  'cms-password_reset-submit_confirm'
] as const)

/** Submit button label matching the active step / Подпись кнопки отправки для текущего шага */
const submitLabel = computed(() => {
  if (isPasswordResetFormRequestStep.value) {
    return translate.value['cms-password_reset-submit_request']
  }

  if (isPasswordResetFormVerifyStep.value) {
    return translate.value['cms-password_reset-submit_verify']
  }

  return translate.value['cms-password_reset-submit_confirm']
})
</script>

<template>
  <CmsComponentOutlet
    name="button"
    class="cms-password-reset-actions__submit"
    :props="{
      type: 'submit',
      label: submitLabel,
      loading: passwordResetFormLoading
    }"
  />
</template>

<style lang="scss"></style>
