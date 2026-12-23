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
    name="actions"
    class="cms-password-reset-actions"
    :props="{
      wrap: true
    }"
  >
    <template #secondary>
      <CmsComponentOutlet
        v-if="step === 'request'"
        name="button-text"
        class="cms-password-reset-actions__have-code"
        :props="{
          type: 'button',
          label: haveCodeLabel,
          disabled: loading
        }"
        @click="emit('open-verify')"
      />

      <template v-else-if="step === 'verify'">
        <CmsComponentOutlet
          name="button-outline"
          class="cms-password-reset-actions__back"
          :props="{
            type: 'button',
            label: backLabel,
            disabled: loading
          }"
          @click="emit('back')"
        />

        <CmsComponentOutlet
          name="button-text"
          class="cms-password-reset-actions__resend"
          :props="{
            type: 'button',
            label: resendLabel,
            disabled: loading
          }"
          @click="emit('resend')"
        />
      </template>

      <CmsComponentOutlet
        v-else-if="step === 'confirm'"
        name="button-outline"
        class="cms-password-reset-actions__back"
        :props="{
          type: 'button',
          label: backLabel,
          disabled: loading
        }"
        @click="emit('back')"
      />
    </template>

    <CmsComponentOutlet
      name="button"
      class="cms-password-reset-actions__submit"
      :props="{
        type: 'submit',
        label: submitLabel,
        loading,
        disabled: loading
      }"
    />
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
