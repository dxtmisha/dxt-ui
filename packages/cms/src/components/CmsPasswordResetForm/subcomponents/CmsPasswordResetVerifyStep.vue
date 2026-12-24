<script setup lang="ts">
import { useTemplateRef } from 'vue'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetFormFieldInstance,
  CmsPasswordResetVerifyStepExpose
} from '../../../composables/useCmsPasswordResetForm'
import type {
  CmsPasswordResetVerifyStepEmits,
  CmsPasswordResetVerifyStepProps
} from '../types'

defineOptions({
  name: 'CmsPasswordResetVerifyStep'
})

defineProps<CmsPasswordResetVerifyStepProps>()
const emit = defineEmits<CmsPasswordResetVerifyStepEmits>()

/** Template ref to the email token input outlet / Ссылка на поле токена сброса */
const tokenElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('tokenElement')
/** Template ref to the phone input outlet / Ссылка на поле телефона */
const phoneElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('phoneElement')
/** Template ref to the SMS code input outlet / Ссылка на поле SMS-кода */
const codeElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('codeElement')

/**
 * Focuses the email reset token input.
 *
 * Устанавливает фокус на поле токена сброса email.
 */
const focusToken = (): void => {
  tokenElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the phone input.
 *
 * Устанавливает фокус на поле телефона.
 */
const focusPhone = (): void => {
  phoneElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the SMS verification code input.
 *
 * Устанавливает фокус на поле SMS-кода подтверждения.
 */
const focusCode = (): void => {
  codeElement.value?.getElement()?.toFocus?.()
}

defineExpose<CmsPasswordResetVerifyStepExpose>({
  focusToken,
  focusPhone,
  focusCode
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-verify-step"
  >
    <CmsComponentOutlet
      v-if="requestSent || phoneCodeSent"
      name="alert-info"
      class="cms-password-reset-verify-step__notice"
      role="status"
      aria-live="polite"
      :props="{
        label: noticeSentLabel
      }"
    />

    <CmsComponentOutlet
      v-if="channel === 'email'"
      ref="tokenElement"
      key="token"
      name="input"
      class="cms-password-reset-verify-step__field"
      :props="{
        modelValue: token,
        name: 'token',
        type: 'text',
        label: tokenLabel,
        autocomplete: 'one-time-code',
        required: true,
        disabled: loading
      }"
      @update:model-value="emit('update:token', $event)"
    />

    <template v-else>
      <CmsComponentOutlet
        v-if="!phoneCodeSent"
        ref="phoneElement"
        key="phone-verify"
        name="input-phone"
        class="cms-password-reset-verify-step__field"
        :props="{
          modelValue: phone,
          name: 'phone',
          label: phoneLabel,
          autocomplete: 'tel',
          required: true,
          disabled: loading
        }"
        @update:model-value="emit('update:phone', $event)"
        @update:e164="emit('update:phoneE164', $event)"
      />

      <CmsComponentOutlet
        ref="codeElement"
        key="code"
        name="input-code"
        class="cms-password-reset-verify-step__field"
        :props="{
          modelValue: code,
          name: 'code',
          length: codeLength,
          label: codeLabel,
          autocomplete: 'one-time-code',
          inputMode: 'numeric',
          disabled: loading
        }"
        @update:model-value="emit('update:code', $event)"
      />
    </template>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
