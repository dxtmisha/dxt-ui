<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormValues } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormValues'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormNotice'
})

const props = defineProps<{
  /** Step owning this notice instance / Шаг, которому принадлежит уведомление */
  step: CmsPasswordResetFormStep
}>()

const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
const { passwordResetFormPhone } = useCmsPasswordResetFormValues()

/** Reactive translations for all form notice messages / Реактивные переводы всех уведомлений формы */
const translate = useTranslateRef([
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-success'
] as const)

/** Registered alert component name matching the step / Имя зарегистрированного alert-компонента для шага */
const name = computed(() => (
  props.step === CmsPasswordResetFormStep.success
    ? 'alert-success'
    : 'alert-info'
))

/**
 * Returns the localized sent-instructions notice for the active channel.
 *
 * Возвращает локализованное уведомление об отправке инструкций для активного канала.
 * @returns Localized notice text / Локализованный текст уведомления
 */
const getVerifySentLabel = (): string => {
  switch (passwordResetFormChannel.value) {
    case CmsPasswordResetChannel.email:
      return translate.value['cms-password_reset-notice_sent_email']
    case CmsPasswordResetChannel.sms:
      return passwordResetFormPhone.value
        ? applyTemplate(
            translate.value['cms-password_reset-notice_sent_sms'],
            // The isolate keeps the number left-to-right inside RTL text / Изоляция сохраняет порядок цифр номера в RTL-тексте
            { phone: `\u2066${passwordResetFormPhone.value}\u2069` }
          )
        : ''
  }
}

/** Localized notice message for the step and channel / Локализованный текст уведомления для шага и канала */
const label = computed(() => {
  switch (props.step) {
    case CmsPasswordResetFormStep.verifySent:
      return getVerifySentLabel()
    case CmsPasswordResetFormStep.success:
      return translate.value['cms-password_reset-success']
    default:
      return ''
  }
})
</script>

<template>
  <CmsComponentOutlet
    v-if="label"
    :name="name"
    class="cms-password-reset-form__notice"
    role="status"
    aria-live="polite"
    :props="{
      label
    }"
  />
</template>

<style lang="scss"></style>
