<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetSubmitButton from './CmsPasswordResetSubmitButton.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from '../../../composables/useCmsPasswordResetFormRequest'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetFormFieldInstance,
  CmsPasswordResetRequestStepExpose
} from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetRequestStep'
})

const {
  passwordResetFormLoading,
  openPasswordResetFormVerify
} = useCmsPasswordResetForm()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

const {
  passwordResetFormEmail,
  passwordResetFormPhone,
  updatePasswordResetFormEmail,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164
} = useCmsPasswordResetFormRequest()

/** Reactive translations for request step field labels / Реактивные переводы подписей полей шага запроса */
const translate = useTranslateRef([
  'cms-password_reset-email',
  'cms-password_reset-phone',
  'cms-password_reset-submit_request',
  'cms-password_reset-action_have_code'
] as const)

/** Template ref to the email input outlet / Ссылка на поле email */
const emailElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('emailElement')
/** Template ref to the phone input outlet / Ссылка на поле телефона */
const phoneElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('phoneElement')

/**
 * Focuses the currently active email or phone input.
 *
 * Устанавливает фокус на активное поле email или телефона.
 */
const focusField = (): void => {
  if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
    emailElement.value?.getElement()?.toFocus?.()
    return
  }

  phoneElement.value?.getElement()?.toFocus?.()
}

defineExpose<CmsPasswordResetRequestStepExpose>({
  focusField
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-request-step"
  >
    <CmsComponentOutlet
      v-if="passwordResetFormChannel === CmsPasswordResetChannel.email"
      ref="emailElement"
      key="email"
      name="input"
      class="cms-password-reset-request-step__field"
      :props="{
        modelValue: passwordResetFormEmail,
        name: 'email',
        type: 'email',
        label: translate['cms-password_reset-email'],
        autocomplete: 'email',
        disabled: passwordResetFormLoading
      }"
      @update:model-value="updatePasswordResetFormEmail"
    />

    <CmsComponentOutlet
      v-else
      ref="phoneElement"
      key="phone-request"
      name="input-phone"
      class="cms-password-reset-request-step__field"
      :props="{
        modelValue: passwordResetFormPhone,
        name: 'phone',
        label: translate['cms-password_reset-phone'],
        autocomplete: 'tel',
        disabled: passwordResetFormLoading
      }"
      @update:model-value="updatePasswordResetFormPhone"
      @update:e164="updatePasswordResetFormPhoneE164"
    />

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsPasswordResetSubmitButton :label="translate['cms-password_reset-submit_request']" />

      <CmsComponentOutlet
        name="link"
        class="cms-password-reset-actions__have-code"
        :props="{
          label: translate['cms-password_reset-action_have_code'],
          disabled: passwordResetFormLoading
        }"
        @click="openPasswordResetFormVerify"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
