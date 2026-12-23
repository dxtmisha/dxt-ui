<script setup lang="ts">
import { useTemplateRef } from 'vue'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import type { CmsComponentOutletExpose } from '../../../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetFormFieldInstance,
  CmsPasswordResetRequestStepExpose
} from '../../../composables/useCmsPasswordResetForm'
import type {
  CmsPasswordResetRequestStepEmits,
  CmsPasswordResetRequestStepProps
} from '../types'

defineOptions({
  name: 'CmsPasswordResetRequestStep'
})

const props = defineProps<CmsPasswordResetRequestStepProps>()
const emit = defineEmits<CmsPasswordResetRequestStepEmits>()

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
  if (props.channel === 'email') {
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
      v-if="channel === 'email'"
      ref="emailElement"
      key="email"
      name="input"
      class="cms-password-reset-request-step__field"
      :props="{
        modelValue: email,
        name: 'email',
        type: 'email',
        label: emailLabel,
        autocomplete: 'email',
        required: true,
        disabled: loading
      }"
      @update:model-value="emit('update:email', $event)"
    />

    <CmsComponentOutlet
      v-else
      ref="phoneElement"
      key="phone-request"
      name="input-phone"
      class="cms-password-reset-request-step__field"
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
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
