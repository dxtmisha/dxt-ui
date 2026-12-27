<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetFormErrors } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStepRequest'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormErrorKey } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormError'
})

const { passwordResetFormError } = useCmsPasswordResetFormErrors()
const { passwordResetFormStepRequestResendWait } = useCmsPasswordResetFormStepRequest()

/** Reactive translations for all form error messages / Реактивные переводы всех сообщений об ошибках формы */
const translate = useTranslateRef([
  'cms-password_reset-error_request',
  'cms-password_reset-error_verify',
  'cms-password_reset-error_confirm',
  'cms-password_reset-error_password_mismatch',
  'cms-password_reset-error_resend_locked'
] as const)

/** Localized error message for the active error code / Локализованный текст активной ошибки */
const label = computed(() => {
  const errorKey = passwordResetFormError.value

  if (!errorKey) {
    return ''
  }

  if (errorKey === CmsPasswordResetFormErrorKey.resendLocked) {
    return passwordResetFormStepRequestResendWait.value
      ? applyTemplate(
          translate.value['cms-password_reset-error_resend_locked'],
          { time: passwordResetFormStepRequestResendWait.value }
        )
      : ''
  }

  return translate.value[errorKey]
})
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
