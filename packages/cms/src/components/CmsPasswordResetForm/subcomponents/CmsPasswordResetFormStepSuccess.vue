<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormNotice from './CmsPasswordResetFormNotice.vue'

import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormStepSuccess'
})

const { passwordResetLoading } = useCmsPasswordReset()
const { updatePasswordResetFormBack } = useCmsPasswordResetFormValues()

/** Reactive translations for success step button label / Реактивный перевод кнопки шага успеха */
const translate = useTranslateRef([
  'cms-password_reset-action_back'
] as const)
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-form__step-success"
  >
    <CmsPasswordResetFormNotice :step="CmsPasswordResetFormStep.success" />

    <CmsComponentOutlet
      name="button-outline"
      class="cms-password-reset-form__back-success"
      :props="{
        type: 'button',
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetLoading
      }"
      @click="updatePasswordResetFormBack(true)"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
