<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormRequestPhone } from '../../../composables/useCmsPasswordResetFormRequestPhone'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type { CmsPasswordResetFormFieldInstance } from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormRequestPhone'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const {
  passwordResetFormPhone,
  passwordResetFormPhoneElement,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164
} = useCmsPasswordResetFormRequestPhone()

/** Reactive translation for the phone field label / Реактивный перевод подписи поля телефона */
const translate = useTranslateRef(['cms-password_reset-phone'] as const)

/**
 * Registers the mounted phone input outlet ref on the request composable.
 *
 * Регистрирует ссылку на поле телефона в composable шага запроса.
 * @param element Mounted outlet instance or null / Экземпляр outlet или null
 */
const setPhoneElement = (element: unknown): void => {
  passwordResetFormPhoneElement.value = (element ?? undefined) as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setPhoneElement"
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
</template>

<style lang="scss"></style>
