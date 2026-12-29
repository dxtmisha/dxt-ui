<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { GeoRef, useMountedRef } from '@dxtmisha/functional'
import {
  ApiResponseEmulator,
  Translate,
  TRANSLATE_GLOBAL_PREFIX,
  type ApiResponseEmulatorInfo
} from '@dxtmisha/functional-basic'

import { CmsAuthorizationForm } from '../../../../cms/src/components/CmsAuthorizationForm'
import { useCmsAuth } from '../../../../cms/src/composables/useCmsAuth'
import { useCmsUser } from '../../../../cms/src/composables/useCmsUser'
import { translateList } from '../../../../cms/src/media/translate/translate'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsAuthorizationFormPage'
})

const EMULATOR_IDS = [
  'cms-auth-login',
  'cms-auth-me',
  'cms-auth-logout',
  'cms-auth-logout-all'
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
  'ja',
  'ko',
  'zh'
] as const

type DemoLanguage = (typeof AVAILABLE_LANGUAGES)[number]

const {
  user,
  isUserAuthenticated,
  userLoading,
  userErrorItem,
  resetUser
} = useCmsUser()

const {
  authLoading,
  logoutAuth,
  logoutAllAuth
} = useCmsAuth()

const isClientMounted = useMountedRef()
const remountKey = ref<number>(0)
const isMounted = ref<boolean>(true)
const activeLanguage = ref<DemoLanguage>('en')
const passwordResetCount = ref<number>(0)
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
    ? `${authLoading.value} / ${userLoading.value}`
    : 'false / false'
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
  remountKey.value += 1
  lastActionResult.value = `Remounted form (#${remountKey.value})`
}

const handlePasswordResetEvent = (): void => {
  passwordResetCount.value += 1
  lastActionResult.value = `Event: password-reset (#${passwordResetCount.value})`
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

const handleLogoutAll = async (): Promise<void> => {
  const response = await logoutAllAuth({ keepCurrent: true })
  lastActionResult.value = `logoutAllAuth: ${JSON.stringify(response)}`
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
  <D1Page label="CmsAuthorizationForm">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsAuthorizationForm with full ApiResponseEmulator scenarios">
      <D1Group label="Default Authorization Form">
        <DemoBox data-testid="cms-auth-demo-default">
          <CmsAuthorizationForm
            :key="remountKey"
            @password-reset="handlePasswordResetEvent"
          />
        </DemoBox>
        <DemoFlex>
          <D1Button
            label="Remount Form"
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
          <D1Button
            label="Logout All (keepCurrent)"
            size="sm"
            outline
            @click="handleLogoutAll"
          />
        </DemoFlex>
        <DemoValue label="Events (password-reset)" :value="passwordResetCount"/>
        <DemoValue label="Authenticated" :value="displayedAuthenticated"/>
        <DemoValue label="User" :value="displayedUser"/>
        <DemoValue label="Loading (auth / user)" :value="displayedLoading"/>
        <DemoValue label="Last Action" :value="lastActionResult"/>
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
          <DemoValue label="Active" :value="info.activeCode"/>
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
        <DemoValue label="Language" :value="activeLanguage"/>
      </D1Group>

      <D1Group label="Responsive Containers">
        <DemoBox class="demo-cms-auth-form-page__narrow" data-testid="cms-auth-demo-narrow">
          <CmsAuthorizationForm/>
        </DemoBox>
        <DemoBox class="demo-cms-auth-form-page__medium" data-testid="cms-auth-demo-medium">
          <CmsAuthorizationForm/>
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount Form' : 'Mount Form'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <DemoBox v-if="isMounted" data-testid="cms-auth-demo-lifecycle">
          <CmsAuthorizationForm/>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-auth-form-page {
  &__narrow {
    max-width: 320px;
  }

  &__medium {
    max-width: 480px;
  }
}
</style>
