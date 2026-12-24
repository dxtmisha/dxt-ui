<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormRequestEmail } from '../../../composables/useCmsPasswordResetFormRequestEmail'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type { CmsPasswordResetFormFieldInstance } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormRequestEmail'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const {
  passwordResetFormEmail,
  passwordResetFormEmailElement,
  updatePasswordResetFormEmail
} = useCmsPasswordResetFormRequestEmail()

/** Reactive translation for the email field label / Реактивный перевод подписи поля email */
const translate = useTranslateRef(['cms-password_reset-email'] as const)

/**
 * Registers the mounted email input outlet ref on the request composable.
 *
 * Регистрирует ссылку на поле email в composable шага запроса.
 * @param element Mounted outlet instance or null / Экземпляр outlet или null
 */
const setEmailElement = (element: unknown): void => {
  passwordResetFormEmailElement.value = (element ?? undefined) as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setEmailElement"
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
</template>

<style lang="scss"></style>
