<script setup lang="ts">
import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import type {
  CmsPasswordResetActionsEmits,
  CmsPasswordResetActionsProps
} from '../types'

defineOptions({
  name: 'CmsPasswordResetActions'
})

defineProps<CmsPasswordResetActionsProps>()
const emit = defineEmits<CmsPasswordResetActionsEmits>()
</script>

<template>
  <CmsComponentOutlet
    name="actions-block"
    class="cms-password-reset-actions"
  >
    <CmsComponentOutlet
      name="button"
      class="cms-password-reset-actions__submit"
      :props="{
        type: 'submit',
        label: submitLabel,
        loading
      }"
    />

    <CmsComponentOutlet
      v-if="step === 'request'"
      name="link"
      class="cms-password-reset-actions__have-code"
      :props="{
        label: haveCodeLabel,
        disabled: loading
      }"
      @click="emit('open-verify')"
    />

    <CmsComponentOutlet
      v-if="step === 'verify'"
      name="link"
      class="cms-password-reset-actions__resend"
      :props="{
        label: resendLabel,
        disabled: loading || resendDisabled
      }"
      @click="emit('resend')"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
