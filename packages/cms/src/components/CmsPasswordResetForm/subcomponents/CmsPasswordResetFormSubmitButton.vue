<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStep'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormSubmitButton'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { passwordResetFormStep } = useCmsPasswordResetFormStep()

/** Reactive translations for submit labels of every step / Реактивные переводы подписей кнопки отправки для всех шагов */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-submit_verify',
  'cms-password_reset-submit_confirm'
] as const)

/** Submit label matching the active step / Подпись кнопки отправки для текущего шага */
const label = computed(() => {
  switch (passwordResetFormStep.value) {
    case CmsPasswordResetFormStep.verifySent:
    case CmsPasswordResetFormStep.verifyCode:
      return translate.value['cms-password_reset-submit_verify']
    case CmsPasswordResetFormStep.confirm:
      return translate.value['cms-password_reset-submit_confirm']
    default:
      return translate.value['cms-password_reset-submit_request']
  }
})
</script>

<template>
  <CmsComponentOutlet
    name="button"
    class="cms-password-reset-form__submit"
    :props="{
      type: 'submit',
      label,
      loading: passwordResetLoading
    }"
  />
</template>

<style lang="scss"></style>
