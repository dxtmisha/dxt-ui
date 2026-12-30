<script setup lang="ts">
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsPasswordResetFormNotice from './CmsPasswordResetFormNotice.vue'

import { CmsPasswordResetFormStep } from '../../../types/user/cmsPasswordResetFormTypes'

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
  <ComponentStorageOutlet
    name="block"
    class="cms-password-reset-form__step-success"
  >
    <CmsPasswordResetFormNotice :step="CmsPasswordResetFormStep.success" />

    <ComponentStorageOutlet
      name="button-outline"
      class="cms-password-reset-form__back-success"
      :props="{
        type: 'button',
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetLoading
      }"
      @click="updatePasswordResetFormBack(true)"
    />
  </ComponentStorageOutlet>
</template>

<style lang="scss"></style>
