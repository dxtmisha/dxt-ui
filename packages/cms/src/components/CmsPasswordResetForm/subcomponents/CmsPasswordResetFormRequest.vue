<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormChannel from './CmsPasswordResetFormChannel.vue'
import CmsPasswordResetFormRequestEmail from './CmsPasswordResetFormRequestEmail.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormRequestPhone from './CmsPasswordResetFormRequestPhone.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from '../../../composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormRequestEmail } from '../../../composables/useCmsPasswordResetFormRequestEmail'
import { useCmsPasswordResetFormRequestPhone } from '../../../composables/useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import type { CmsPasswordResetFormRequestExpose } from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormRequest'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()

/**
 * Switches directly to the verification step when no request is running.
 *
 * Переводит на шаг проверки, если сейчас нет активного запроса.
 */
const openVerify = (): void => {
  if (!passwordResetFormLoading.value) {
    setPasswordResetFormStep(CmsPasswordResetFormStep.verify)
  }
}

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

const {
  passwordResetFormResendWait,
  passwordResetFormRequestError
} = useCmsPasswordResetFormRequest()

const { focusPasswordResetFormEmail } = useCmsPasswordResetFormRequestEmail()
const { focusPasswordResetFormPhone } = useCmsPasswordResetFormRequestPhone()

/** Reactive translations for request step labels and errors / Реактивные переводы подписей и ошибок шага запроса */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-action_have_code',
  'cms-password_reset-error_request',
  'cms-password_reset-error_resend_locked'
] as const)

/** Localized error message for the request step / Локализованный текст ошибки шага запроса */
const errorLabel = computed(() => {
  if (!passwordResetFormRequestError.value) {
    return ''
  }

  if (passwordResetFormResendWait.value) {
    return applyTemplate(
      translate.value['cms-password_reset-error_resend_locked'],
      { time: passwordResetFormResendWait.value }
    )
  }

  return translate.value['cms-password_reset-error_request']
})

/**
 * Focuses the currently active email or phone input.
 *
 * Устанавливает фокус на активное поле email или телефона.
 */
const focusField = (): void => {
  if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
    focusPasswordResetFormEmail()
    return
  }

  focusPasswordResetFormPhone()
}

defineExpose<CmsPasswordResetFormRequestExpose>({
  focusField
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-request-step"
  >
    <CmsPasswordResetFormChannel />

    <CmsPasswordResetFormRequestEmail
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
    />

    <CmsPasswordResetFormRequestPhone v-else />

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsPasswordResetFormSubmitButton :label="translate['cms-password_reset-submit_request']" />

      <CmsComponentOutlet
        name="link"
        class="cms-password-reset-actions__have-code"
        :props="{
          label: translate['cms-password_reset-action_have_code'],
          disabled: passwordResetFormLoading
        }"
        @click="openVerify"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
