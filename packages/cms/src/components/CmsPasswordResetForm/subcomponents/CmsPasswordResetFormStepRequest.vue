<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStep'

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

const { passwordResetLoading } = useCmsPasswordReset()
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { openPasswordResetFormStepVerifyCode } = useCmsPasswordResetFormStep()

/** Reactive translations for request step labels / Реактивные переводы подписей шага запроса */
const translate = useTranslateRef([
  'cms-password_reset-action_have_code'
] as const)
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-form__step-request"
  >
    <CmsPasswordResetFormChannel />

    <CmsPasswordResetFormInputEmail v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />
    <CmsPasswordResetFormInputPhone v-else />

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton />

    <CmsComponentOutlet
      name="link"
      class="cms-password-reset-form__have-code"
      :props="{
        label: translate['cms-password_reset-action_have_code'],
        disabled: passwordResetLoading
      }"
      @click="openPasswordResetFormStepVerifyCode"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
