<script setup lang="ts">
import { computed } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStepRequest'

import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormNotice from './CmsPasswordResetFormNotice.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetFormStep } from '../../../types/user/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/user/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifySent'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const {
  passwordResetFormStepRequestResendWait,
  resendPasswordResetFormStepRequest
} = useCmsPasswordResetFormStepRequest()

/** Reactive translations for sent verify step actions / Реактивные переводы действий шага проверки после отправки */
const translate = useTranslateRef([
  'cms-password_reset-action_resend',
  'cms-password_reset-action_resend_wait'
] as const)

/** Resend link label, with the countdown while locked / Подпись ссылки повтора, с отсчётом во время блокировки */
const resendLabel = computed(() => (
  passwordResetFormStepRequestResendWait.value
    ? applyTemplate(translate.value['cms-password_reset-action_resend_wait'], { time: passwordResetFormStepRequestResendWait.value })
    : translate.value['cms-password_reset-action_resend']
))
</script>

<template>
  <ComponentStorageOutlet
    name="block"
    class="cms-password-reset-form__step-verify-sent"
  >
    <CmsPasswordResetFormNotice :step="CmsPasswordResetFormStep.verifySent" />

    <CmsPasswordResetFormInputToken v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />
    <CmsPasswordResetFormInputCode v-else />

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton />

    <ComponentStorageOutlet
      name="link"
      class="cms-password-reset-form__resend"
      :props="{
        label: resendLabel,
        disabled: passwordResetLoading || Boolean(passwordResetFormStepRequestResendWait)
      }"
      @click="resendPasswordResetFormStepRequest"
    />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
