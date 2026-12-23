<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { GeoRef, useMountedRef, useTranslateRef } from '@dxtmisha/functional'
import {
  ApiResponseEmulator,
  applyTemplate,
  Translate,
  TRANSLATE_GLOBAL_PREFIX,
  type ApiResponseEmulatorInfo
} from '@dxtmisha/functional-basic'

import { CmsPasswordResetForm } from '../../../../cms/src/components/CmsPasswordResetForm'
import CmsPasswordResetActions from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetActions.vue'
import CmsPasswordResetConfirmStep from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetConfirmStep.vue'
import CmsPasswordResetRequestStep from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetRequestStep.vue'
import CmsPasswordResetSuccessStep from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetSuccessStep.vue'
import CmsPasswordResetVerifyStep from '../../../../cms/src/components/CmsPasswordResetForm/subcomponents/CmsPasswordResetVerifyStep.vue'
import { useCmsPasswordReset } from '../../../../cms/src/composables/useCmsPasswordReset'
import {
  CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH,
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH
} from '../../../../cms/src/composables/useCmsPasswordResetForm'
import { useCmsUser } from '../../../../cms/src/composables/useCmsUser'
import { translateList } from '../../../../cms/src/media/translate/translate'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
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

const translate = useTranslateRef([
  'cms-password_reset-email',
  'cms-password_reset-phone',
  'cms-password_reset-token',
  'cms-password_reset-code',
  'cms-password_reset-new_password',
  'cms-password_reset-confirm_password',
  'cms-password_reset-error_password_mismatch',
  'cms-password_reset-error_password_length',
  'cms-password_reset-submit_request',
  'cms-password_reset-submit_verify',
  'cms-password_reset-submit_confirm',
  'cms-password_reset-action_have_code',
  'cms-password_reset-action_resend',
  'cms-password_reset-action_back',
  'cms-password_reset-action_start_over',
  'cms-password_reset-notice_sent_email',
  'cms-password_reset-notice_sent_sms',
  'cms-password_reset-success'
] as const)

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
const activeLanguage = ref<DemoLanguage>('en')
const lastActionResult = ref<string>('none')
const lastSubcomponentEvent = ref<string>('none')
const emulatorVersion = ref<number>(0)

const showcaseEmail = ref<string>('admin@example.com')
const showcasePhone = ref<string>('+84901234567')
const showcaseToken = ref<string>('reset-token-demo-123')
const showcaseCode = ref<string>('123456')
const showcasePassword = ref<string>('NewSecurePass123!')
const showcasePasswordConfirm = ref<string>('NewSecurePass123!')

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

const passwordMinLengthMessage = computed<string>(() => applyTemplate(
  translate.value['cms-password_reset-error_password_length'],
  { min: CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH }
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
  <DemoLinkBlack/>
  <D1Page label="CmsPasswordResetForm">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsPasswordResetForm with full ApiResponseEmulator scenarios and step subcomponents">
      <D1Group label="Default Password Reset Form">
        <DemoBox data-testid="cms-password-reset-demo-default">
          <CmsPasswordResetForm :key="remountKey"/>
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

        <D1Block label="CmsPasswordResetRequestStep">
          <D1Grid>
            <D1GridItem base="12" md="4">
              <DemoBox data-testid="cms-password-reset-step-request-email">
                <CmsPasswordResetRequestStep
                  channel="email"
                  :email="showcaseEmail"
                  :phone="showcasePhone"
                  :loading="false"
                  :email-label="translate['cms-password_reset-email']"
                  :phone-label="translate['cms-password_reset-phone']"
                  @update:email="showcaseEmail = String($event ?? ''); logSubcomponentEvent('request:update:email', $event)"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="4">
              <DemoBox data-testid="cms-password-reset-step-request-sms">
                <CmsPasswordResetRequestStep
                  channel="sms"
                  :email="showcaseEmail"
                  :phone="showcasePhone"
                  :loading="false"
                  :email-label="translate['cms-password_reset-email']"
                  :phone-label="translate['cms-password_reset-phone']"
                  @update:phone="showcasePhone = String($event ?? ''); logSubcomponentEvent('request:update:phone', $event)"
                  @update:phone-e164="logSubcomponentEvent('request:update:phoneE164', $event)"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="4">
              <DemoBox data-testid="cms-password-reset-step-request-loading">
                <CmsPasswordResetRequestStep
                  channel="email"
                  :email="showcaseEmail"
                  :phone="showcasePhone"
                  :loading="true"
                  :email-label="translate['cms-password_reset-email']"
                  :phone-label="translate['cms-password_reset-phone']"
                />
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetVerifyStep">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-email-sent">
                <CmsPasswordResetVerifyStep
                  channel="email"
                  :phone="showcasePhone"
                  :token="showcaseToken"
                  :code="showcaseCode"
                  :code-length="CMS_PASSWORD_RESET_SMS_CODE_LENGTH"
                  :loading="false"
                  :request-sent="true"
                  :notice-sent-label="translate['cms-password_reset-notice_sent_email']"
                  :token-label="translate['cms-password_reset-token']"
                  :phone-label="translate['cms-password_reset-phone']"
                  :code-label="translate['cms-password_reset-code']"
                  @update:token="showcaseToken = String($event ?? ''); logSubcomponentEvent('verify:update:token', $event)"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-email">
                <CmsPasswordResetVerifyStep
                  channel="email"
                  :phone="showcasePhone"
                  token=""
                  :code="showcaseCode"
                  :code-length="CMS_PASSWORD_RESET_SMS_CODE_LENGTH"
                  :loading="false"
                  :request-sent="false"
                  :notice-sent-label="translate['cms-password_reset-notice_sent_email']"
                  :token-label="translate['cms-password_reset-token']"
                  :phone-label="translate['cms-password_reset-phone']"
                  :code-label="translate['cms-password_reset-code']"
                  @update:token="logSubcomponentEvent('verify-empty:update:token', $event)"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-sms-sent">
                <CmsPasswordResetVerifyStep
                  channel="sms"
                  :phone="showcasePhone"
                  :token="showcaseToken"
                  :code="showcaseCode"
                  :code-length="CMS_PASSWORD_RESET_SMS_CODE_LENGTH"
                  :loading="false"
                  :request-sent="true"
                  :notice-sent-label="translate['cms-password_reset-notice_sent_sms']"
                  :token-label="translate['cms-password_reset-token']"
                  :phone-label="translate['cms-password_reset-phone']"
                  :code-label="translate['cms-password_reset-code']"
                  @update:phone="showcasePhone = String($event ?? ''); logSubcomponentEvent('verify:update:phone', $event)"
                  @update:phone-e164="logSubcomponentEvent('verify:update:phoneE164', $event)"
                  @update:code="showcaseCode = String($event ?? ''); logSubcomponentEvent('verify:update:code', $event)"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-verify-sms-loading">
                <CmsPasswordResetVerifyStep
                  channel="sms"
                  :phone="showcasePhone"
                  :token="showcaseToken"
                  :code="showcaseCode"
                  :code-length="CMS_PASSWORD_RESET_SMS_CODE_LENGTH"
                  :loading="true"
                  :request-sent="true"
                  :notice-sent-label="translate['cms-password_reset-notice_sent_sms']"
                  :token-label="translate['cms-password_reset-token']"
                  :phone-label="translate['cms-password_reset-phone']"
                  :code-label="translate['cms-password_reset-code']"
                />
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetConfirmStep">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-confirm-default">
                <D1Form @submit.prevent="logSubcomponentEvent('confirm:submit')">
                  <CmsPasswordResetConfirmStep
                    :password="showcasePassword"
                    :password-confirm="showcasePasswordConfirm"
                    :password-min-length="CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH"
                    :loading="false"
                    :password-label="translate['cms-password_reset-new_password']"
                    :password-confirm-label="translate['cms-password_reset-confirm_password']"
                    :password-min-length-message="passwordMinLengthMessage"
                    :password-mismatch-message="translate['cms-password_reset-error_password_mismatch']"
                    @update:password="showcasePassword = String($event ?? ''); logSubcomponentEvent('confirm:update:password', '[redacted]')"
                    @update:password-confirm="showcasePasswordConfirm = String($event ?? ''); logSubcomponentEvent('confirm:update:passwordConfirm', '[redacted]')"
                  />
                </D1Form>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-confirm-loading">
                <D1Form @submit.prevent>
                  <CmsPasswordResetConfirmStep
                    :password="showcasePassword"
                    :password-confirm="showcasePasswordConfirm"
                    :password-min-length="CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH"
                    :loading="true"
                    :password-label="translate['cms-password_reset-new_password']"
                    :password-confirm-label="translate['cms-password_reset-confirm_password']"
                    :password-min-length-message="passwordMinLengthMessage"
                    :password-mismatch-message="translate['cms-password_reset-error_password_mismatch']"
                  />
                </D1Form>
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetSuccessStep">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-success-default">
                <CmsPasswordResetSuccessStep
                  :success-label="translate['cms-password_reset-success']"
                  :start-over-label="translate['cms-password_reset-action_start_over']"
                  :loading="false"
                  @start-over="logSubcomponentEvent('success:start-over')"
                />
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-step-success-loading">
                <CmsPasswordResetSuccessStep
                  :success-label="translate['cms-password_reset-success']"
                  :start-over-label="translate['cms-password_reset-action_start_over']"
                  :loading="true"
                />
              </DemoBox>
            </D1GridItem>
          </D1Grid>
        </D1Block>

        <D1Block label="CmsPasswordResetActions">
          <D1Grid>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-actions-request">
                <D1Form @submit.prevent="logSubcomponentEvent('actions:request:submit')">
                  <CmsPasswordResetActions
                    step="request"
                    :submit-label="translate['cms-password_reset-submit_request']"
                    :have-code-label="translate['cms-password_reset-action_have_code']"
                    :back-label="translate['cms-password_reset-action_back']"
                    :resend-label="translate['cms-password_reset-action_resend']"
                    :loading="false"
                    @open-verify="logSubcomponentEvent('actions:request:open-verify')"
                  />
                </D1Form>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-actions-verify">
                <D1Form @submit.prevent="logSubcomponentEvent('actions:verify:submit')">
                  <CmsPasswordResetActions
                    step="verify"
                    :submit-label="translate['cms-password_reset-submit_verify']"
                    :have-code-label="translate['cms-password_reset-action_have_code']"
                    :back-label="translate['cms-password_reset-action_back']"
                    :resend-label="translate['cms-password_reset-action_resend']"
                    :loading="false"
                    @back="logSubcomponentEvent('actions:verify:back')"
                    @resend="logSubcomponentEvent('actions:verify:resend')"
                  />
                </D1Form>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-actions-confirm">
                <D1Form @submit.prevent="logSubcomponentEvent('actions:confirm:submit')">
                  <CmsPasswordResetActions
                    step="confirm"
                    :submit-label="translate['cms-password_reset-submit_confirm']"
                    :have-code-label="translate['cms-password_reset-action_have_code']"
                    :back-label="translate['cms-password_reset-action_back']"
                    :resend-label="translate['cms-password_reset-action_resend']"
                    :loading="false"
                    @back="logSubcomponentEvent('actions:confirm:back')"
                  />
                </D1Form>
              </DemoBox>
            </D1GridItem>
            <D1GridItem base="12" md="6">
              <DemoBox data-testid="cms-password-reset-actions-loading">
                <D1Form @submit.prevent>
                  <CmsPasswordResetActions
                    step="verify"
                    :submit-label="translate['cms-password_reset-submit_verify']"
                    :have-code-label="translate['cms-password_reset-action_have_code']"
                    :back-label="translate['cms-password_reset-action_back']"
                    :resend-label="translate['cms-password_reset-action_resend']"
                    :loading="true"
                  />
                </D1Form>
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
