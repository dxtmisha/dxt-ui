<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormErrors } from '../../../composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStepVerify } from '../../../composables/useCmsPasswordResetFormStepVerify'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifyCode'
})

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { passwordResetFormError } = useCmsPasswordResetFormErrors()
const { submitPasswordResetFormStepVerify } = useCmsPasswordResetFormStepVerify()

/** Reactive translations for manual verify step actions and errors / Реактивные переводы действий и ошибок шага ручного ввода кода */
const translate = useTranslateRef([
  'cms-password_reset-submit_verify',
  'cms-password_reset-error_verify'
] as const)

/** Localized error message for the manual verify step / Локализованный текст ошибки шага ручного ввода кода */
const errorLabel = computed(() => (
  passwordResetFormError.value === CmsPasswordResetFormErrorKey.verify
    ? translate.value['cms-password_reset-error_verify']
    : ''
))
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsPasswordResetFormInputToken
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
      :step="CmsPasswordResetFormStep.verifyCode"
    />

    <template v-else>
      <CmsPasswordResetFormInputPhone :step="CmsPasswordResetFormStep.verifyCode" />
      <CmsPasswordResetFormInputCode :step="CmsPasswordResetFormStep.verifyCode" />
    </template>

    <CmsPasswordResetFormError :label="errorLabel" />

    <CmsPasswordResetFormSubmitButton
      :label="translate['cms-password_reset-submit_verify']"
      @click="submitPasswordResetFormStepVerify"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
