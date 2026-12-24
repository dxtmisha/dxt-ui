<script setup lang="ts">
import { computed, watch } from 'vue'
import { isApiSuccess, useTranslateRef } from '@dxtmisha/functional'

import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import CmsPasswordResetFormConfirm from './subcomponents/CmsPasswordResetFormConfirm.vue'
import CmsPasswordResetFormRequest from './subcomponents/CmsPasswordResetFormRequest.vue'
import CmsPasswordResetFormSuccess from './subcomponents/CmsPasswordResetFormSuccess.vue'
import CmsPasswordResetFormVerify from './subcomponents/CmsPasswordResetFormVerify.vue'
import { useCmsPasswordResetForm } from '../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../composables/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormConfirm } from '../../composables/useCmsPasswordResetFormConfirm'
import { useCmsPasswordResetFormRequest } from '../../composables/useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormStep } from '../../composables/useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormVerify } from '../../composables/useCmsPasswordResetFormVerify'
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
  prevPasswordResetFormStep,
  setPasswordResetFormStep
} = useCmsPasswordResetFormStep()

/** Init channel switcher provider / Инициализация провайдера переключателя каналов */
const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

/** Init request step provider / Инициализация провайдера шага запроса */
const {
  clearPasswordResetRequestSent,
  clearPasswordResetRequestError,
  submitPasswordResetRequestStep
} = useCmsPasswordResetFormRequest()

/** Init verify step provider / Инициализация провайдера шага проверки */
const {
  clearPasswordResetVerifyFields,
  clearPasswordResetVerifyError,
  submitPasswordResetVerifyStep
} = useCmsPasswordResetFormVerify()

/** Init confirm step provider / Инициализация провайдера шага подтверждения */
const {
  clearPasswordResetPasswords,
  clearPasswordResetConfirmError,
  submitPasswordResetConfirmStep
} = useCmsPasswordResetFormConfirm()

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
 * Submits the active step and reports the saved password.
 *
 * Отправляет активный шаг и сообщает о сохранении пароля.
 * @param event Native submit event / Событие отправки формы
 */
const submitForm = async (event?: SubmitEvent): Promise<void> => {
  event?.preventDefault()

  if (passwordResetFormLoading.value) {
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    await submitPasswordResetRequestStep()
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.verify) {
    await submitPasswordResetVerifyStep()
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.confirm) {
    const response = await submitPasswordResetConfirmStep()

    if (response && isApiSuccess(response) && response.data?.reset) {
      emit('success')
    }
  }
}

/**
 * Returns to the previous step, or reports leaving the form from the first one.
 *
 * Возвращает на предыдущий шаг, а с первого сообщает о выходе из формы.
 */
const goBack = (): void => {
  if (passwordResetFormLoading.value) {
    return
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    emit('back')
    return
  }

  clearPasswordResetRequestError()
  clearPasswordResetVerifyError()
  clearPasswordResetConfirmError()

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.confirm) {
    clearPasswordResetPasswords()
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

  clearPasswordResetRequestError()
  clearPasswordResetVerifyError()
  clearPasswordResetConfirmError()
  clearPasswordResetPasswords()
  clearPasswordResetVerifyFields()
  clearPasswordResetRequestSent()
  setPasswordResetFormStep(CmsPasswordResetFormStep.request)
  emit('back')
}

/** Supporting section description matching the active step and channel / Описание секции для текущего шага и канала */
const sectionDescription = computed(() => {
  if (passwordResetFormStep.value === CmsPasswordResetFormStep.request) {
    return translate.value['cms-password_reset-description_request']
  }

  if (passwordResetFormStep.value === CmsPasswordResetFormStep.verify) {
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
    ref="formElement"
    name="form"
    class="cms-password-reset-form"
    @submit="submitForm"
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
          <CmsPasswordResetFormRequest ref="requestStepElement" />
        </template>

        <template #verify>
          <CmsPasswordResetFormVerify ref="verifyStepElement" />
        </template>

        <template #confirm>
          <CmsPasswordResetFormConfirm ref="confirmStepElement" />
        </template>

        <template #success>
          <CmsPasswordResetFormSuccess @start-over="goBackFromSuccess" />
        </template>
      </CmsComponentOutlet>
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
