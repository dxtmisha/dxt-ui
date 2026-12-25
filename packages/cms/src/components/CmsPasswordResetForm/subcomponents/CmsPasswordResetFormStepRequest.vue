<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormErrors } from '../../../composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetFormStepRequest'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormChannel from './CmsPasswordResetFormChannel.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputEmail from './CmsPasswordResetFormInputEmail.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepRequest'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { passwordResetFormError } = useCmsPasswordResetFormErrors()
const {
  passwordResetFormStepRequestResendWait,
  submitPasswordResetFormStepRequest
} = useCmsPasswordResetFormStepRequest()
const { openPasswordResetFormStepVerifyCode } = useCmsPasswordResetFormStep()

/** Reactive translations for request step labels and errors / Реактивные переводы подписей и ошибок шага запроса */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-action_have_code',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked'
] as const)

/** Localized error message for the request step / Локализованный текст ошибки шага запроса */
const errorLabel = computed(() => {
  if (
    passwordResetFormError.value === CmsPasswordResetFormErrorKey.resendLocked
    && passwordResetFormStepRequestResendWait.value
  ) {
    return applyTemplate(
      translate.value['cms-password_reset-error_resend_locked'],
      { time: passwordResetFormStepRequestResendWait.value }
    )
  }

  if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.request) {
    return translate.value['cms-password_reset-error_request']
  }

  return ''
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-request-step"
  >
    <CmsPasswordResetFormChannel />

    <CmsPasswordResetFormInputEmail
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
      :step="CmsPasswordResetFormStep.request"
    />
    <CmsPasswordResetFormInputPhone
      v-else
      :step="CmsPasswordResetFormStep.request"
    />

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsPasswordResetFormSubmitButton
      :label="translate['cms-password_reset-submit_request']"
      @click="submitPasswordResetFormStepRequest"
    />
    <CmsComponentOutlet
      name="link"
      class="cms-password-reset-actions__have-code"
      :props="{
        label: translate['cms-password_reset-action_have_code'],
        disabled: passwordResetFormLoading
      }"
      @click="openPasswordResetFormStepVerifyCode"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
