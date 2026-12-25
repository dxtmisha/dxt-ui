<script setup lang="ts">
import { computed, watch } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormElements } from '../../composables/useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from '../../composables/useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormStep } from '../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepConfirm } from '../../composables/useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormStepRequest } from '../../composables/useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from '../../composables/useCmsPasswordResetFormStepVerify'
import { useCmsPasswordResetFormValues } from '../../composables/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import CmsPasswordResetFormStepConfirm from './subcomponents/CmsPasswordResetFormStepConfirm.vue'
import CmsPasswordResetFormStepRequest from './subcomponents/CmsPasswordResetFormStepRequest.vue'
import CmsPasswordResetFormStepSuccess from './subcomponents/CmsPasswordResetFormStepSuccess.vue'
import CmsPasswordResetFormStepVerifyCode from './subcomponents/CmsPasswordResetFormStepVerifyCode.vue'
import CmsPasswordResetFormStepVerifySent from './subcomponents/CmsPasswordResetFormStepVerifySent.vue'

import { CmsPasswordResetFormStep } from '../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../types/cmsPasswordResetTypes'
import {
  CmsPasswordResetFormDefaults,
  type CmsPasswordResetFormEmits,
  type CmsPasswordResetFormProps,
  type CmsPasswordResetFormSlots
} from './types'

defineOptions({
  name: 'CmsPasswordResetForm'
})

const props = withDefaults(defineProps<CmsPasswordResetFormProps>(), CmsPasswordResetFormDefaults)
const emit = defineEmits<CmsPasswordResetFormEmits>()
defineSlots<CmsPasswordResetFormSlots>()

/** Reactive translations for password reset form labels and step descriptions / Реактивные переводы подписей и описаний шагов формы сброса пароля */
const translate = useTranslateRef([
  'cms-password_reset-title',
  'cms-password_reset-description_request',
  'cms-password_reset-description_verify_email',
  'cms-password_reset-description_verify_sms',
  'cms-password_reset-description_confirm',
  'cms-password_reset-description_success',
  'cms-password_reset-action_back'
] as const)

/** Initializes provide/inject state for the form and its steps / Инициализирует provide/inject-состояние формы и её шагов */
const { passwordResetFormLoading } = useCmsPasswordResetForm()

/** Init step state provider / Инициализация провайдера шагов */
const {
  passwordResetFormStep,
  isPasswordResetFormStepVerify,
  prevPasswordResetFormStep,
  setPasswordResetFormStep
} = useCmsPasswordResetFormStep()

/** Init channel switcher provider / Инициализация провайдера переключателя каналов */
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

/** Init form field values provider / Инициализация провайдера значений полей формы */
useCmsPasswordResetFormValues()

/** Init per-step field elements provider / Инициализация провайдера элементов полей по шагам */
useCmsPasswordResetFormElements()

/** Init step errors provider / Инициализация провайдера ошибок шагов */
useCmsPasswordResetFormErrors()

/** Init request step provider / Инициализация провайдера шага запроса */
useCmsPasswordResetFormStepRequest()

/** Init verify step provider / Инициализация провайдера шага проверки */
useCmsPasswordResetFormStepVerify()

/** Init confirm step provider / Инициализация провайдера шага подтверждения */
useCmsPasswordResetFormStepConfirm()

watch(
  () => props.step,
  (step) => {
    if (step) {
      setPasswordResetFormStep(step)
    }
  },
  { immediate: true }
)

/**
 * Prevents native form submission since each step handles its own submit action.
 *
 * Предотвращает нативную отправку формы, так как каждый шаг сам обрабатывает отправку.
 * @param event Native submit event / Событие отправки формы
 */
const onSubmit = (event?: SubmitEvent): void => {
  event?.preventDefault()
}

/**
 * Returns to the first step, or reports leaving the form from the first one.
 *
 * Возвращает на первый шаг, а с первого сообщает о выходе из формы.
 */
const goBack = (): void => {
  if (passwordResetFormLoading.value) {
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    emit('back')
    return
  }

  prevPasswordResetFormStep()
}

/**
 * Returns to the first step and reports that the user left the success step.
 *
 * Возвращает на первый шаг и сообщает, что пользователь покинул шаг успеха.
 */
const goBackFromSuccess = (): void => {
  if (passwordResetFormLoading.value) {
    return
  }

  setPasswordResetFormStep(CmsPasswordResetFormStep.request)
  emit('back')
}

/** Supporting section description matching the active step and channel / Описание секции для текущего шага и канала */
const sectionDescription = computed(() => {
  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    return translate.value['cms-password_reset-description_request']
  }

  if (isPasswordResetFormStepVerify.value) {
    return passwordResetFormChannel.value === CmsPasswordResetChannel.email
      ? translate.value['cms-password_reset-description_verify_email']
      : translate.value['cms-password_reset-description_verify_sms']
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.confirm) {
    return translate.value['cms-password_reset-description_confirm']
  }

  return translate.value['cms-password_reset-description_success']
})
</script>

<template>
  <CmsComponentOutlet
    name="form"
    class="cms-password-reset-form"
    @submit="onSubmit"
  >
    <CmsComponentOutlet
      v-if="passwordResetFormStep !== CmsPasswordResetFormStep.success"
      name="link"
      class="cms-password-reset-form__back"
      :props="{
        label: translate['cms-password_reset-action_back'],
        disabled: passwordResetFormLoading
      }"
      @click="goBack"
    />

    <CmsComponentOutlet
      name="section"
      :props="{
        label: translate['cms-password_reset-title'],
        description: sectionDescription
      }"
    >
      <CmsComponentOutlet
        name="motion-axis"
        class="cms-password-reset-form__steps"
        :props="{
          selected: passwordResetFormStep,
          axis: 'x',
          direction: 'auto',
          animationHeight: true
        }"
      >
        <template #request>
          <CmsPasswordResetFormStepRequest />
        </template>

        <template #verifySent>
          <CmsPasswordResetFormStepVerifySent />
        </template>

        <template #verifyCode>
          <CmsPasswordResetFormStepVerifyCode />
        </template>

        <template #confirm>
          <CmsPasswordResetFormStepConfirm @success="emit('success')" />
        </template>

        <template #success>
          <CmsPasswordResetFormStepSuccess @start-over="goBackFromSuccess" />
        </template>
      </CmsComponentOutlet>
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
