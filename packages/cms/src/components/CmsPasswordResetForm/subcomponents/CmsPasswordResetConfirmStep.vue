<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetConfirmStepExpose,
  CmsPasswordResetFormFieldInstance
} from '../../../composables/useCmsPasswordResetForm'
import type {
  CmsPasswordResetConfirmStepEmits,
  CmsPasswordResetConfirmStepProps
} from '../types'

defineOptions({
  name: 'CmsPasswordResetConfirmStep'
})

const props = defineProps<CmsPasswordResetConfirmStepProps>()
const emit = defineEmits<CmsPasswordResetConfirmStepEmits>()

/** Template ref to the new password input outlet / Ссылка на поле нового пароля */
const passwordElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('passwordElement')
/** Template ref to the confirm password input outlet / Ссылка на поле подтверждения пароля */
const passwordConfirmElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>('passwordConfirmElement')

/** Validation messages for the new password input / Сообщения валидации для поля нового пароля */
const passwordValidationCode = computed(() => ({
  tooShort: props.passwordMinLengthMessage
}))

/** Cross-field validation matcher for password confirmation / Конфигурация проверки совпадения паролей */
const passwordMatchConfig = computed(() => ({
  name: 'password',
  validationMessage: props.passwordMismatchMessage
}))

/**
 * Focuses the new password input.
 *
 * Устанавливает фокус на поле нового пароля.
 */
const focusPassword = (): void => {
  passwordElement.value?.getElement()?.toFocus?.()
}

/**
 * Focuses the password confirmation input.
 *
 * Устанавливает фокус на поле подтверждения пароля.
 */
const focusPasswordConfirm = (): void => {
  passwordConfirmElement.value?.getElement()?.toFocus?.()
}

defineExpose<CmsPasswordResetConfirmStepExpose>({
  focusPassword,
  focusPasswordConfirm
})
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-confirm-step"
  >
    <CmsComponentOutlet
      ref="passwordElement"
      key="password"
      name="input"
      class="cms-password-reset-confirm-step__field"
      :props="{
        modelValue: password,
        name: 'password',
        type: 'password',
        label: passwordLabel,
        autocomplete: 'new-password',
        minlength: passwordMinLength,
        validationCode: passwordValidationCode,
        required: true,
        disabled: loading
      }"
      @update:model-value="emit('update:password', $event)"
    />

    <CmsComponentOutlet
      ref="passwordConfirmElement"
      key="password-confirm"
      name="input"
      class="cms-password-reset-confirm-step__field"
      :props="{
        modelValue: passwordConfirm,
        name: 'passwordConfirm',
        type: 'password',
        label: passwordConfirmLabel,
        autocomplete: 'new-password',
        match: passwordMatchConfig,
        required: true,
        disabled: loading
      }"
      @update:model-value="emit('update:passwordConfirm', $event)"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
