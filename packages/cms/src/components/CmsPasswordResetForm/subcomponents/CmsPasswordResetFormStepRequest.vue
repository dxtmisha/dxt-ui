<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetFormStepRequest'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormChannel from './CmsPasswordResetFormChannel.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputEmail from './CmsPasswordResetFormInputEmail.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepRequest'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { submitPasswordResetFormStepRequest } = useCmsPasswordResetFormStepRequest()
const { openPasswordResetFormStepVerifyCode } = useCmsPasswordResetFormStep()

/** Reactive translations for request step labels / Реактивные переводы подписей шага запроса */
const translate = useTranslateRef([
  'cms-password_reset-submit_request',
  'cms-password_reset-action_have_code'
] as const)
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-request-step"
  >
    <CmsPasswordResetFormChannel />

    <CmsPasswordResetFormInputEmail v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />
    <CmsPasswordResetFormInputPhone v-else />

    <CmsPasswordResetFormError />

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
