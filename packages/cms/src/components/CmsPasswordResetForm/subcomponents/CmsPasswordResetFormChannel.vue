<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordResetForm } from '../../../composables/useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetFormChannel'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormChannel'
})

const { passwordResetFormLoading } = useCmsPasswordResetForm()

const {
  passwordResetFormChannel,
  updatePasswordResetFormChannel
} = useCmsPasswordResetFormChannel()

/** Reactive translations for channel switcher labels / Реактивные переводы подписей переключателя каналов */
const translate = useTranslateRef([
  'cms-password_reset-channel_aria',
  'cms-password_reset-channel_email',
  'cms-password_reset-channel_sms'
] as const)

/** Localized channel switcher items / Локализованные элементы переключателя каналов */
const channelList = computed(() => [
  {
    label: translate.value['cms-password_reset-channel_email'],
    value: CmsPasswordResetChannel.email,
    disabled: passwordResetFormLoading.value
  },
  {
    label: translate.value['cms-password_reset-channel_sms'],
    value: CmsPasswordResetChannel.sms,
    disabled: passwordResetFormLoading.value
  }
])
</script>

<template>
  <CmsComponentOutlet
    name="segment-control"
    class="cms-password-reset-form__channel"
    :aria-label="translate['cms-password_reset-channel_aria']"
    :props="{
      selected: passwordResetFormChannel,
      list: channelList
    }"
    @update:selected="updatePasswordResetFormChannel"
  />
</template>

<style lang="scss"></style>
