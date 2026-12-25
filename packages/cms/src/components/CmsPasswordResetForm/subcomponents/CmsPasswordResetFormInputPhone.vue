<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormElements } from '../../../composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormStep } from '../../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import {
  CmsPasswordResetFormField,
  type CmsPasswordResetFormStep
} from '../../../types/cmsPasswordResetFormTypes'

defineOptions({
  name: 'CmsPasswordResetFormInputPhone'
})

const props = defineProps<{
  /** Step owning this field instance / Шаг, которому принадлежит экземпляр поля */
  step?: CmsPasswordResetFormStep
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()
const { passwordResetFormStep } = useCmsPasswordResetFormStep()
const { setPasswordResetFormElement } = useCmsPasswordResetFormElements()
const {
  passwordResetFormPhone,
  updatePasswordResetFormPhone,
  updatePasswordResetFormPhoneE164
} = useCmsPasswordResetFormValues()

/** Reactive translation for the phone field label / Реактивный перевод подписи поля телефона */
const translate = useTranslateRef(['cms-password_reset-phone'] as const)

/** Target step key for registering this field element / Ключ шага для регистрации элемента поля */
const targetStep = props.step ?? passwordResetFormStep.value

/**
 * Registers or clears the mounted phone input outlet for this step.
 *
 * Регистрирует или очищает ссылку на смонтированное поле телефона для этого шага.
 * @param target Mounted outlet instance or null / Экземпляр outlet или null
 */
const setElement = (target: unknown): void => {
  setPasswordResetFormElement(targetStep, CmsPasswordResetFormField.phone, target)
}
</script>

<template>
  <CmsComponentOutlet
    :ref="setElement"
    key="phone"
    name="input-phone"
    class="cms-password-reset-form-input-phone"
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
