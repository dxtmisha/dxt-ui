<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from '../../../composables/useCmsPasswordResetFormStepVerify'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormNotice from './CmsPasswordResetFormNotice.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifySent'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const {
  passwordResetFormStepRequestResendWait,
  resendPasswordResetFormStepRequest
} = useCmsPasswordResetFormStepRequest()
const { submitPasswordResetFormStepVerify } = useCmsPasswordResetFormStepVerify()

/** Reactive translations for sent verify step actions / Реактивные переводы действий шага проверки после отправки */
const translate = useTranslateRef([
  'cms-password_reset-submit_verify',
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
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsPasswordResetFormNotice :step="CmsPasswordResetFormStep.verifySent" />

    <CmsPasswordResetFormInputToken v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />
    <CmsPasswordResetFormInputCode v-else />

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton
      :label="translate['cms-password_reset-submit_verify']"
      @click="submitPasswordResetFormStepVerify"
    />

    <CmsComponentOutlet
      name="link"
      class="cms-password-reset-actions__resend"
      :props="{
        label: resendLabel,
        disabled: passwordResetFormLoading || Boolean(passwordResetFormStepRequestResendWait)
      }"
      @click="resendPasswordResetFormStepRequest"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
