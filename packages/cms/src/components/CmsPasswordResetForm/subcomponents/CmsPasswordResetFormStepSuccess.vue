<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import type { CmsPasswordResetFormSuccessEmits } from '../types'

defineOptions({
  name: 'CmsPasswordResetFormStepSuccess'
})

const emit = defineEmits<CmsPasswordResetFormSuccessEmits>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()

/** Reactive translations for success step notice and button labels / Реактивные переводы уведомления и кнопки шага успеха */
const translate = useTranslateRef([
  'cms-password_reset-success',
  'cms-password_reset-action_back'
] as const)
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
        label: translate['cms-password_reset-success']
      }"
    />

    <CmsComponentOutlet
      name="actions-block"
      class="cms-password-reset-actions"
    >
      <CmsComponentOutlet
        name="button-outline"
        class="cms-password-reset-success-step__start-over"
        :props="{
          type: 'button',
          label: translate['cms-password_reset-action_back'],
          disabled: passwordResetFormLoading
        }"
        @click="emit('start-over')"
      />
    </CmsComponentOutlet>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
