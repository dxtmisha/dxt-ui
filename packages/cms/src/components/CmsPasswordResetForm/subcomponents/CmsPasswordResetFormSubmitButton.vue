<script setup lang="ts">
import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

defineOptions({
  name: 'CmsPasswordResetFormSubmitButton'
})

defineProps<{
  /** Localized submit button label / Локализованная подпись кнопки отправки */
  label: string
}>()

const emit = defineEmits<{
  /** Emitted when the submit button is clicked / Событие клика по кнопке отправки */
  click: []
}>()

const { passwordResetFormLoading } = useCmsPasswordResetForm()

/**
 * Emits the click event when no request is in progress.
 *
 * Генерирует событие клика, если нет активного запроса.
 */
const onClick = (): void => {
  if (!passwordResetFormLoading.value) {
    emit('click')
  }
}
</script>

<template>
  <CmsComponentOutlet
    name="button"
    class="cms-password-reset-actions__submit"
    :props="{
      type: 'button',
      label,
      loading: passwordResetFormLoading
    }"
    @click="onClick"
  />
</template>

<style lang="scss"></style>
