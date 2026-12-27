<script setup lang="ts">
import { computed } from 'vue'
import { useTranslateRef } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'

import CmsComponentOutlet from '../../CmsComponentOutlet.vue'

import { CmsPasswordResetChannel } from '../../../types/cmsPasswordResetTypes'

defineOptions({
  name: 'CmsPasswordResetFormChannel'
})

const { passwordResetLoading } = useCmsPasswordReset()

const {
  passwordResetFormChannel,
  passwordResetFormChannelList,
  isPasswordResetFormChannelMultiple,
  updatePasswordResetFormChannel
} = useCmsPasswordResetFormChannel()

/** Reactive translations for channel switcher labels / Реактивные переводы подписей переключателя каналов */
const translate = useTranslateRef([
  'cms-password_reset-channel_aria',
  'cms-password_reset-channel_email',
  'cms-password_reset-channel_sms'
] as const)

/** Localized channel switcher items / Локализованные элементы переключателя каналов */
const channelList = computed(() => passwordResetFormChannelList.map(channel => ({
  label: channel === CmsPasswordResetChannel.email
    ? translate.value['cms-password_reset-channel_email']
    : translate.value['cms-password_reset-channel_sms'],
  value: channel,
  disabled: passwordResetLoading.value
})))
</script>

<template>
  <CmsComponentOutlet
    v-if="isPasswordResetFormChannelMultiple"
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
