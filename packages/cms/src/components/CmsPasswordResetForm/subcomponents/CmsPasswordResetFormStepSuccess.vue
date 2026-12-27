<script setup lang="ts">
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'
import CmsPasswordResetFormNotice from './CmsPasswordResetFormNotice.vue'

import { CmsPasswordResetFormStep } from '../../../types/cmsPasswordResetFormTypes'
import type { CmsPasswordResetFormSuccessEmits } from '../types'

defineOptions({
  name: 'CmsPasswordResetFormStepSuccess'
})

const emit = defineEmits<CmsPasswordResetFormSuccessEmits>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()

/** Reactive translations for success step button label / Реактивный перевод кнопки шага успеха */
const translate = useTranslateRef([
  'cms-password_reset-action_back'
] as const)
</script>

<template>
  <CmsComponentOutlet
    name="block"
    class="cms-password-reset-success-step"
  >
    <CmsPasswordResetFormNotice :step="CmsPasswordResetFormStep.success" />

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
