<script setup lang="ts">
import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import type {
  CmsPasswordResetSuccessStepEmits,
  CmsPasswordResetSuccessStepProps
} from '../types'

defineOptions({
  name: 'CmsPasswordResetSuccessStep'
})

defineProps<CmsPasswordResetSuccessStepProps>()
const emit = defineEmits<CmsPasswordResetSuccessStepEmits>()
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-success-step"
  >
    <CmsComponentOutlet
      name="alert-success"
      class="cms-password-reset-success-step__notice"
      role="status"
      aria-live="polite"
      :props="{
        label: successLabel
      }"
    />

    <CmsComponentOutlet
      name="button-outline"
      class="cms-password-reset-success-step__start-over"
      :props="{
        type: 'button',
        label: startOverLabel,
        disabled: loading
      }"
      @click="emit('start-over')"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
