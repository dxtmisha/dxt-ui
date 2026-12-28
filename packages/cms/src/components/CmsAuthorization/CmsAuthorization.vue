<script setup lang="ts">
import { ref, watch } from 'vue'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsUser } from '../../composables/useCmsUser'
import { CMS_GLOBAL_DEFAULTS } from '../../functions/initCms/initCmsGlobal'

import CmsAuthenticatedWarning from '../CmsAuthenticatedWarning/CmsAuthenticatedWarning.vue'
import CmsAuthorizationForm from '../CmsAuthorizationForm/CmsAuthorizationForm.vue'
import CmsComponentOutlet from '../CmsComponentOutlet.vue'
import CmsPasswordResetForm from '../CmsPasswordResetForm/CmsPasswordResetForm.vue'

import { CmsGlobalKey } from '../../types/cmsInitTypes'
import {
  CmsAuthorizationDefaults,
  CmsAuthorizationMode,
  type CmsAuthorizationEmits,
  type CmsAuthorizationProps,
  type CmsAuthorizationSlots
} from './types'

defineOptions({
  name: 'CmsAuthorization'
})

const props = withDefaults(defineProps<CmsAuthorizationProps>(), CmsAuthorizationDefaults)
const emit = defineEmits<CmsAuthorizationEmits>()
defineSlots<CmsAuthorizationSlots>()

const { isUserAuthenticated } = useCmsUser()

const isPasswordResetEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordReset)
  ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordReset]
const isPasswordResetEmailEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)
  ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetEmail]
const isPasswordResetSmsEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)
  ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetSms]
const isPasswordResetAvailable = isPasswordResetEnabled
  && (isPasswordResetEmailEnabled || isPasswordResetSmsEnabled)

/** Active view inside the motion-axis container / Активный экран внутри контейнера motion-axis */
const activeMode = ref<CmsAuthorizationMode>(CmsAuthorizationMode.authorization)

/**
 * Switches to the requested view when supported by global CMS settings.
 *
 * Переключает активный экран, если он разрешён глобальными настройками CMS.
 * @param nextMode Target view mode / Целевой экран
 * @param shouldEmit Whether to emit `update:mode` / Отправлять ли событие `update:mode`
 */
const setMode = (
  nextMode: CmsAuthorizationMode,
  shouldEmit: boolean = true
): void => {
  const resolvedMode = nextMode === CmsAuthorizationMode.passwordReset && !isPasswordResetAvailable
    ? CmsAuthorizationMode.authorization
    : nextMode

  if (resolvedMode === activeMode.value) {
    return
  }

  activeMode.value = resolvedMode

  if (shouldEmit) {
    emit('update:mode', resolvedMode)
  }
}

watch(
  () => props.mode,
  (mode) => {
    if (mode) {
      setMode(mode, false)
    }
  },
  { immediate: true }
)

/**
 * Opens the password reset form view.
 *
 * Открывает экран формы восстановления пароля.
 */
const openPasswordReset = (): void => {
  setMode(CmsAuthorizationMode.passwordReset)
}

/**
 * Returns to the sign-in form view.
 *
 * Возвращается к экрану формы входа.
 */
const openAuthorization = (): void => {
  setMode(CmsAuthorizationMode.authorization)
}
</script>

<template>
  <CmsAuthenticatedWarning
    v-if="isUserAuthenticated"
    class="cms-authorization__warning"
  />
  <CmsComponentOutlet
    v-else
    name="motion-axis"
    class="cms-authorization"
    :props="{
      selected: activeMode,
      axis: 'x',
      direction: 'auto',
      animationHeight: true
    }"
  >
    <template #authorization>
      <CmsAuthorizationForm @password-reset="openPasswordReset" />
    </template>

    <template #passwordReset>
      <CmsPasswordResetForm
        @back="openAuthorization"
        @success="emit('password-reset-success')"
      />
    </template>
  </CmsComponentOutlet>
</template>

<style lang="scss"></style>
