<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { GeoRef, useMountedRef } from '@dxtmisha/functional'
import {
  ApiResponseEmulator,
  Translate,
  TRANSLATE_GLOBAL_PREFIX,
  type ApiResponseEmulatorInfo
} from '@dxtmisha/functional-basic'

import { CmsPasswordResetForm } from '../../../../cms/src/components/CmsPasswordResetForm'
import CmsPasswordResetFormStepConfirm from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormStepConfirm.vue'
import CmsPasswordResetFormStepRequest from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormStepRequest.vue'
import CmsPasswordResetFormStepSuccess from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormStepSuccess.vue'
import CmsPasswordResetFormStepVerifyCode from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormStepVerifyCode.vue'
import CmsPasswordResetFormStepVerifySent from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormStepVerifySent.vue'
import CmsPasswordResetFormSubmitButton from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetFormSubmitButton.vue'
import { useCmsPasswordReset } from '../../../../cms/src/composables/useCmsPasswordReset'
import { useCmsUser } from '../../../../cms/src/composables/useCmsUser'
import { translateList } from '../../../../cms/src/media/translate/translate'
import { CmsPasswordResetFormStep } from '../../../../cms/src/types/user/cmsPasswordResetFormTypes'

import DemoBox from '../../components/DemoBox.vue'
import DemoCmsPasswordResetStepScope from '../../components/DemoCmsPasswordResetStepScope.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsPasswordResetFormPage'
})

const EMULATOR_IDS = [
  'cms-auth-password-reset-request',
  'cms-auth-password-reset-verify',
  'cms-auth-password-reset-confirm',
  'cms-auth-me'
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

const AVAILABLE_STEPS = [
  CmsPasswordResetFormStep.request,
  CmsPasswordResetFormStep.verifySent,
  CmsPasswordResetFormStep.verifyCode,
  CmsPasswordResetFormStep.confirm,
  CmsPasswordResetFormStep.success
] as const

const {
  user,
  isUserAuthenticated,
  userLoading,
  userErrorItem,
  resetUser
} = useCmsUser()

const {
  passwordResetRequestLoading,
  passwordResetVerifyLoading,
  passwordResetConfirmLoading
} = useCmsPasswordReset()

const isClientMounted = useMountedRef()
const remountKey = ref<number>(0)
const isMounted = ref<boolean>(true)
const forcedStep = ref<CmsPasswordResetFormStep | undefined>(undefined)
const activeLanguage = ref<DemoLanguage>('en')
const successCount = ref<number>(0)
const backCount = ref<number>(0)
const lastActionResult = ref<string>('none')
const lastSubcomponentEvent = ref<string>('none')
const emulatorVersion = ref<number>(0)

const displayedAuthenticated = computed<boolean>(() => isClientMounted.value ? isUserAuthenticated.value : false)
const displayedUser = computed<string>(() => (
  isClientMounted.value && user.value
    ? `${user.value.email} (${user.value.roles.join(', ') || 'no roles'})`
    : 'none'
))
const displayedLoading = computed<string>(() => (
  isClientMounted.value
    ? `${passwordResetRequestLoading.value} / ${passwordResetVerifyLoading.value} / ${passwordResetConfirmLoading.value} / ${userLoading.value}`
    : 'false / false / false / false'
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
  forcedStep.value = undefined
  remountKey.value += 1
  lastActionResult.value = `Remounted form (#${remountKey.value})`
}

const setForcedStep = (step?: CmsPasswordResetFormStep): void => {
  forcedStep.value = step
  lastActionResult.value = `Forced step -> ${step ?? 'auto'}`
}

const handleSuccessEvent = (): void => {
  successCount.value += 1
  lastActionResult.value = `Event: success (#${successCount.value})`
}

const handleBackEvent = (): void => {
  backCount.value += 1
  lastActionResult.value = `Event: back (#${backCount.value})`
}

const handleCheckSession = async (): Promise<void> => {
  await resetUser()
  lastActionResult.value = isUserAuthenticated.value
    ? `Authenticated as ${user.value?.email}`
    : `Unauthenticated (${userErrorItem.value?.getCode() ?? 'no session'})`
}

const logSubcomponentEvent = (eventName: string, value?: unknown): void => {
  lastSubcomponentEvent.value = value === undefined
    ? eventName
    : `${eventName}: ${String(value)}`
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
  <D1Page label="CmsPasswordResetForm">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsPasswordResetForm with full ApiResponseEmulator scenarios and step subcomponents">
      <D1Group label="Default Password Reset Form">
        <DemoBox data-testid="cms-password-reset-demo-default">
          <CmsPasswordResetForm
            :key="remountKey"
            :step="forcedStep"
            @success="handleSuccessEvent"
            @back="handleBackEvent"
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
        </DemoFlex>
        <D1Block label="Controlled step prop">
          <DemoFlex>
            <D1Button
              label="auto"
              :primary="forcedStep === undefined"
              :outline="forcedStep !== undefined"
              size="sm"
              @click="setForcedStep(undefined)"
            />
            <D1Button
              v-for="step in AVAILABLE_STEPS"
              :key="step"
              :label="step"
              :primary="forcedStep === step"
              :outline="forcedStep !== step"
              size="sm"
              @click="setForcedStep(step)"
            />
          </DemoFlex>
        </D1Block>
        <DemoValue label="Forced Step Prop" :value="forcedStep ?? 'auto'"/>
        <DemoValue label="Events (success / back)" :value="`${successCount} / ${backCount}`"/>
        <DemoValue label="Authenticated" :value="displayedAuthenticated"/>
        <DemoValue label="User" :value="displayedUser"/>
        <DemoValue label="Loading (request / verify / confirm / user)" :value="displayedLoading"/>
        <DemoValue label="Last Action" :value="lastActionResult"/>
        <D1Block label="Deterministic Test Inputs (default mode)">
          <DemoValue label="Email (success / error / rate limit)" value="admin@example.com / error@example.com / ratelimit@example.com"/>
          <DemoValue label="Email token (valid / invalid)" value="reset-token-demo-123 / invalid / expired"/>
          <DemoValue label="SMS phone (success / error)" value="+84901234567 / +84000000000"/>
          <DemoValue label="SMS code (valid / invalid)" value="123456 / 000000"/>
          <DemoValue label="New password (min 8 chars)" value="NewSecurePass123!"/>
        </D1Block>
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

      <D1Group label="Step Subcomponents Showcase">
        <DemoValue label="Last Subcomponent Event" :value="lastSubcomponentEvent"/>

        <D1Block label="CmsPasswordResetFormStepRequest">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-request-email">
                <DemoCmsPasswordResetStepScope step="request" channel="email">
                  <D1Form @submit.prevent="logSubcomponentEvent('request-email:submit')">
                    <CmsPasswordResetFormStepRequest/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-request-sms">
                <DemoCmsPasswordResetStepScope step="request" channel="sms">
                  <D1Form @submit.prevent="logSubcomponentEvent('request-sms:submit')">
                    <CmsPasswordResetFormStepRequest/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetFormStepVerifySent">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-sent-email">
                <DemoCmsPasswordResetStepScope step="verifySent" channel="email">
                  <D1Form @submit.prevent="logSubcomponentEvent('verify-sent-email:submit')">
                    <CmsPasswordResetFormStepVerifySent/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-sent-sms">
                <DemoCmsPasswordResetStepScope step="verifySent" channel="sms">
                  <D1Form @submit.prevent="logSubcomponentEvent('verify-sent-sms:submit')">
                    <CmsPasswordResetFormStepVerifySent/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetFormStepVerifyCode">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-code-email">
                <DemoCmsPasswordResetStepScope step="verifyCode" channel="email">
                  <D1Form @submit.prevent="logSubcomponentEvent('verify-code-email:submit')">
                    <CmsPasswordResetFormStepVerifyCode/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-code-sms">
                <DemoCmsPasswordResetStepScope step="verifyCode" channel="sms">
                  <D1Form @submit.prevent="logSubcomponentEvent('verify-code-sms:submit')">
                    <CmsPasswordResetFormStepVerifyCode/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetFormStepConfirm">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-confirm-default">
                <DemoCmsPasswordResetStepScope step="confirm">
                  <D1Form @submit.prevent="logSubcomponentEvent('confirm:submit')">
                    <CmsPasswordResetFormStepConfirm/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetFormStepSuccess">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-success-default">
                <DemoCmsPasswordResetStepScope step="success">
                  <CmsPasswordResetFormStepSuccess/>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetFormSubmitButton">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-submit-request">
                <DemoCmsPasswordResetStepScope step="request">
                  <D1Form @submit.prevent="logSubcomponentEvent('submit-request:submit')">
                    <CmsPasswordResetFormSubmitButton/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-submit-verify">
                <DemoCmsPasswordResetStepScope step="verifySent">
                  <D1Form @submit.prevent="logSubcomponentEvent('submit-verify:submit')">
                    <CmsPasswordResetFormSubmitButton/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-submit-confirm">
                <DemoCmsPasswordResetStepScope step="confirm">
                  <D1Form @submit.prevent="logSubcomponentEvent('submit-confirm:submit')">
                    <CmsPasswordResetFormSubmitButton/>
                  </D1Form>
                </DemoCmsPasswordResetStepScope>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>
      </D1Group>

      <D1Group label="Responsive Containers">
        <DemoBox class="demo-cms-password-reset-form-page__narrow" data-testid="cms-password-reset-demo-narrow">
          <CmsPasswordResetForm/>
        </DemoBox>
        <DemoBox class="demo-cms-password-reset-form-page__medium" data-testid="cms-password-reset-demo-medium">
          <CmsPasswordResetForm/>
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
        <DemoBox v-if="isMounted" data-testid="cms-password-reset-demo-lifecycle">
          <CmsPasswordResetForm/>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-password-reset-form-page {
  &__narrow {
    max-width: 320px;
  }

  &__medium {
    max-width: 480px;
  }
}
</style>
