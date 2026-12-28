<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { GeoRef, useMountedRef } from '@dxtmisha/functional'
import {
  ApiResponseEmulator,
  Translate,
  TRANSLATE_GLOBAL_PREFIX,
  type ApiResponseEmulatorInfo
} from '@dxtmisha/functional-basic'

import { CmsAuthorization, CmsAuthorizationMode } from '../../../../cms/src/components/CmsAuthorization'
import { useCmsAuth } from '../../../../cms/src/composables/useCmsAuth'
import { useCmsPasswordReset } from '../../../../cms/src/composables/useCmsPasswordReset'
import { useCmsUser } from '../../../../cms/src/composables/useCmsUser'
import { translateList } from '../../../../cms/src/media/translate/translate'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsAuthorizationPage'
})

const EMULATOR_IDS = [
  'cms-auth-login',
  'cms-auth-me',
  'cms-auth-logout',
  'cms-auth-password-reset-request',
  'cms-auth-password-reset-verify',
  'cms-auth-password-reset-confirm'
] as const

type EmulatorId = (typeof EMULATOR_IDS)[number]

const AVAILABLE_LANGUAGES = [
  'en',
  'ru',
  'vi',
  'ar',
  'de',
  'es',
  'fr',
  'he',
  'it',
  'ja',
  'ko',
  'pl',
  'pt',
  'tr',
  'uk',
  'zh'
] as const

type DemoLanguage = (typeof AVAILABLE_LANGUAGES)[number]

const AVAILABLE_MODES = [
  CmsAuthorizationMode.authorization,
  CmsAuthorizationMode.passwordReset
] as const

const {
  user,
  isUserAuthenticated,
  userLoading,
  userErrorItem,
  resetUser
} = useCmsUser()

const {
  authLoading,
  logoutAuth
} = useCmsAuth()

const { passwordResetLoading } = useCmsPasswordReset()

const isClientMounted = useMountedRef()
const remountKey = ref<number>(0)
const isMounted = ref<boolean>(true)
const forcedMode = ref<CmsAuthorizationMode | undefined>(undefined)
const activeLanguage = ref<DemoLanguage>('en')
const modeChangeCount = ref<number>(0)
const lastMode = ref<string>('authorization')
const passwordResetSuccessCount = ref<number>(0)
const lastActionResult = ref<string>('none')
const emulatorVersion = ref<number>(0)

const displayedAuthenticated = computed<boolean>(() => isClientMounted.value ? isUserAuthenticated.value : false)
const displayedUser = computed<string>(() => (
  isClientMounted.value && user.value
    ? `${user.value.email} (${user.value.roles.join(', ') || 'no roles'})`
    : 'none'
))
const displayedLoading = computed<string>(() => (
  isClientMounted.value
    ? `${authLoading.value} / ${passwordResetLoading.value} / ${userLoading.value}`
    : 'false / false / false'
))

const emulatorInfos = computed<ApiResponseEmulatorInfo[]>(() => {
  void emulatorVersion.value
  return EMULATOR_IDS
    .map(id => ApiResponseEmulator.getInfo(id))
    .filter((item): item is ApiResponseEmulatorInfo => Boolean(item))
})

const setEmulatorResponse = (id: EmulatorId, code: string): void => {
  const ok = ApiResponseEmulator.setResponse(id, code)
  emulatorVersion.value += 1
  lastActionResult.value = `${id} -> ${code} (${ok ? 'ok' : 'failed'})`
}

const resetAllEmulators = (): void => {
  ApiResponseEmulator.resetActive()
  emulatorVersion.value += 1
  lastActionResult.value = 'All emulators reset to default'
}

const handleRemount = (): void => {
  forcedMode.value = undefined
  remountKey.value += 1
  lastMode.value = 'authorization'
  lastActionResult.value = `Remounted authorization flow (#${remountKey.value})`
}

const setForcedMode = (mode?: CmsAuthorizationMode): void => {
  forcedMode.value = mode
  lastActionResult.value = `Forced mode -> ${mode ?? 'auto'}`
}

const handleUpdateMode = (mode: CmsAuthorizationMode): void => {
  modeChangeCount.value += 1
  lastMode.value = mode
  lastActionResult.value = `Event: update:mode -> ${mode} (#${modeChangeCount.value})`
}

const handlePasswordResetSuccess = (): void => {
  passwordResetSuccessCount.value += 1
  lastActionResult.value = `Event: password-reset-success (#${passwordResetSuccessCount.value})`
}

const handleCheckSession = async (): Promise<void> => {
  await resetUser()
  lastActionResult.value = isUserAuthenticated.value
    ? `Authenticated as ${user.value?.email}`
    : `Unauthenticated (${userErrorItem.value?.getCode() ?? 'no session'})`
}

const handleLogout = async (): Promise<void> => {
  const response = await logoutAuth()
  lastActionResult.value = `logoutAuth: ${JSON.stringify(response)}`
}

const switchLanguage = async (language: DemoLanguage): Promise<void> => {
  const key = language === 'en' ? TRANSLATE_GLOBAL_PREFIX : language
  const loader = translateList[key]
  if (loader) {
    const dictionary = await loader()
    Translate.addSyncByLocation({
      [language]: dictionary
    })
  }
  GeoRef.set(language)
  activeLanguage.value = language
  lastActionResult.value = `Language switched to ${language}`
}

onUnmounted(() => {
  ApiResponseEmulator.resetActive()
})
</script>

<template>
  <D1Page label="CmsAuthorization">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsAuthorization combining sign-in and password reset flows">
      <D1Group label="Default Authorization Flow">
        <DemoBox data-testid="cms-authorization-demo-default">
          <CmsAuthorization
            :key="remountKey"
            :mode="forcedMode"
            @update:mode="handleUpdateMode"
            @password-reset-success="handlePasswordResetSuccess"
          />
        </DemoBox>
        <DemoFlex>
          <D1Button
            label="Remount"
            size="sm"
            outline
            @click="handleRemount"
          />
          <D1Button
            label="Check Session (auth/me)"
            size="sm"
            outline
            @click="handleCheckSession"
          />
          <D1Button
            label="Logout"
            size="sm"
            outline
            @click="handleLogout"
          />
        </DemoFlex>
        <D1Block label="Controlled mode prop">
          <DemoFlex>
            <D1Button
              label="auto"
              :primary="forcedMode === undefined"
              :outline="forcedMode !== undefined"
              size="sm"
              @click="setForcedMode(undefined)"
            />
            <D1Button
              v-for="mode in AVAILABLE_MODES"
              :key="mode"
              :label="mode"
              :primary="forcedMode === mode"
              :outline="forcedMode !== mode"
              size="sm"
              @click="setForcedMode(mode)"
            />
          </DemoFlex>
        </D1Block>
        <DemoValue label="Forced Mode Prop" :value="forcedMode ?? 'auto'" />
        <DemoValue label="Active Mode (last emitted)" :value="lastMode" />
        <DemoValue label="Events (update:mode / password-reset-success)" :value="`${modeChangeCount} / ${passwordResetSuccessCount}`" />
        <DemoValue label="Authenticated" :value="displayedAuthenticated" />
        <DemoValue label="User" :value="displayedUser" />
        <DemoValue label="Loading (auth / passwordReset / user)" :value="displayedLoading" />
        <DemoValue label="Last Action" :value="lastActionResult" />
      </D1Group>

      <D1Group label="API Response Emulator Scenarios">
        <DemoFlex>
          <D1Button
            label="Reset All Emulators"
            size="sm"
            @click="resetAllEmulators"
          />
        </DemoFlex>

        <D1Block
          v-for="info in emulatorInfos"
          :key="info.id"
          :label="info.id"
          :description="info.description"
        >
          <DemoValue label="Active" :value="info.activeCode" />
          <DemoFlex>
            <D1Button
              v-for="code in info.codes"
              :key="code"
              :label="code"
              :primary="info.activeCode === code"
              :outline="info.activeCode !== code"
              size="sm"
              @click="setEmulatorResponse(info.id as EmulatorId, code)"
            />
          </DemoFlex>
        </D1Block>
      </D1Group>

      <D1Group label="Localization & RTL">
        <DemoFlex>
          <D1Button
            v-for="language in AVAILABLE_LANGUAGES"
            :key="language"
            :label="language"
            :primary="activeLanguage === language"
            :outline="activeLanguage !== language"
            size="sm"
            @click="switchLanguage(language)"
          />
        </DemoFlex>
        <DemoValue label="Language" :value="activeLanguage" />
      </D1Group>

      <D1Group label="Responsive Containers">
        <DemoBox class="demo-cms-authorization-page__narrow" data-testid="cms-authorization-demo-narrow">
          <CmsAuthorization />
        </DemoBox>
        <DemoBox class="demo-cms-authorization-page__medium" data-testid="cms-authorization-demo-medium">
          <CmsAuthorization :mode="CmsAuthorizationMode.passwordReset" />
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount Authorization' : 'Mount Authorization'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted" />
        </DemoFlex>
        <DemoBox v-if="isMounted" data-testid="cms-authorization-demo-lifecycle">
          <CmsAuthorization />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-authorization-page {
  &__narrow {
    max-width: 320px;
  }

  &__medium {
    max-width: 480px;
  }
}
</style>
