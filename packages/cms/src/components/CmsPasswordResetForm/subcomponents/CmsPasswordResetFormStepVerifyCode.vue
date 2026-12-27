<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStepVerify } from '../../../composables/useCmsPasswordResetFormStepVerify'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputCode from './CmsPasswordResetFormInputCode.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormInputToken from './CmsPasswordResetFormInputToken.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepVerifyCode'
})

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { submitPasswordResetFormStepVerify } = useCmsPasswordResetFormStepVerify()

/** Reactive translations for manual verify step actions / Реактивные переводы действий шага ручного ввода кода */
const translate = useTranslateRef([
  'cms-password_reset-submit_verify'
] as const)
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsPasswordResetFormInputToken v-if="passwordResetFormChannel === CmsPasswordResetChannel.email" />

    <template v-else>
      <CmsPasswordResetFormInputPhone />
      <CmsPasswordResetFormInputCode />
    </template>

    <CmsPasswordResetFormError />

    <CmsPasswordResetFormSubmitButton
      :label="translate['cms-password_reset-submit_verify']"
      @click="submitPasswordResetFormStepVerify"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
