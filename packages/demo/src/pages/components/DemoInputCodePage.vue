<script setup lang="ts">
import { ref } from 'vue'
import type { InputCodeExpose } from '@dxtmisha/constructor/InputCode'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const basicCode = ref<string>('')
const basicModelEmitCount = ref<number>(0)
const sixDigitCode = ref<string>('123456')
const dynamicLength = ref<number>(6)
const verifiedCode = ref<string>('1234')
const alphanumericCode = ref<string>('A1')
const exposeReference = ref<InputCodeExpose>()
const exposeCode = ref<string>('')
const exposeReadout = ref<string>('')
const dynamicDisabled = ref<boolean>(false)
const dynamicValidation = ref<boolean>(true)
const formCode = ref<string>('')
const formSubmitted = ref<string>('')
const isMounted = ref<boolean>(true)

const onBasicModelUpdate = (value: string): void => {
  basicCode.value = value
  basicModelEmitCount.value += 1
}

const callGetValue = (): void => {
  exposeReadout.value = exposeReference.value?.getValue() ?? ''
}

const callSet = (value: string): void => {
  exposeReference.value?.set(value)
  exposeReadout.value = exposeReference.value?.getValue() ?? ''
}

const callReset = (): void => {
  exposeReference.value?.reset()
  exposeReadout.value = exposeReference.value?.getValue() ?? ''
}

const callFocus = (): void => {
  exposeReference.value?.toFocus()
}

const onFormSubmit = (event: Event): void => {
  const formElement = event.currentTarget as HTMLFormElement | null
  const formDataValue = formElement ? String(new FormData(formElement).get('form-otp') ?? '') : formCode.value
  formSubmitted.value = formDataValue
}

const onFormReset = (): void => {
  formCode.value = ''
  formSubmitted.value = ''
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="InputCode" class="demo-input-code-page">
    <D1Section description="A validation code input component designed for OTP (One-Time Passwords) or SMS verification codes">
      <D1Block label="General Usage & Sizes">
        <D1Group label="Basic (4 Digits, v-model)">
          <DemoFlex>
            <D1Button label="Set 4291" size="sm" outline data-testid="ic-basic-set" @click="basicCode = '4291'" />
            <D1Button label="Clear" size="sm" outline data-testid="ic-basic-clear" @click="basicCode = ''" />
          </DemoFlex>
          <D1InputCode
            :model-value="basicCode"
            label="SMS Code"
            helper-message="Enter 4 digits received via SMS"
            placeholder="0"
            data-testid="ic-basic"
            @update:model-value="onBasicModelUpdate"
          />
          <DemoValue :value="basicCode" data-testid="ic-basic-val" />
          <DemoValue label="Model Emits" :value="basicModelEmitCount" data-testid="ic-basic-emits" />
        </D1Group>

        <D1Group label="Custom & Dynamic Length (v-model:value)">
          <DemoFlex>
            <D1Button
              label="Length 4"
              size="sm"
              :selected="dynamicLength === 4"
              outline
              data-testid="ic-len-4"
              @click="dynamicLength = 4"
            />
            <D1Button
              label="Length 6"
              size="sm"
              :selected="dynamicLength === 6"
              outline
              data-testid="ic-len-6"
              @click="dynamicLength = 6"
            />
          </DemoFlex>
          <D1InputCode
            v-model:value="sixDigitCode"
            :length="dynamicLength"
            label="6-Digit Security Code"
            placeholder="•"
            data-testid="ic-length-6"
          />
          <DemoValue :value="sixDigitCode" data-testid="ic-length-val" />
        </D1Group>

        <D1Group label="Item Sizes & Styles (itemAttrs)">
          <D1InputCode :item-attrs="{ size: 'sm' }" label="Small (sm)" :length="4" placeholder="S" />
          <D1InputCode :item-attrs="{ size: 'md' }" label="Medium (md)" :length="4" placeholder="M" />
          <D1InputCode :item-attrs="{ size: 'lg' }" label="Large (lg)" :length="4" placeholder="L" />
          <D1InputCode :item-attrs="{ size: 'display' }" label="Display" :length="4" placeholder="D" />
        </D1Group>
      </D1Block>

      <D1Block label="Feedback, Validation & States">
        <D1Group label="Success & Loading">
          <D1InputCode
            v-model="verifiedCode"
            :success="true"
            label="Verified Code"
            helper-message="Code matched successfully"
            data-testid="ic-success"
          />
          <D1InputCode
            :loading="true"
            label="Verifying..."
            helper-message="Please wait while verifying"
            data-testid="ic-loading"
          />
          <D1InputCode
            :loading="true"
            helper-message="Loading indicator without label text"
            data-testid="ic-loading-only"
          />
        </D1Group>

        <D1Group label="Validation, Warning & Force Show Message">
          <DemoFlex>
            <D1Button
              :label="dynamicValidation ? 'Clear Validation' : 'Trigger Validation'"
              data-testid="ic-toggle-validation"
              @click="dynamicValidation = !dynamicValidation"
            />
            <D1Button
              :label="dynamicDisabled ? 'Enable Input' : 'Set Disabled'"
              outline
              data-testid="ic-toggle-disabled"
              @click="dynamicDisabled = !dynamicDisabled"
            />
          </DemoFlex>
          <D1InputCode
            label="Validation Code"
            :validation="dynamicValidation"
            :validation-message="dynamicValidation ? 'Incorrect verification code' : undefined"
            warning-message="2 attempts remaining"
            data-testid="ic-validation"
          />
          <D1InputCode
            label="Disabled + Force Show Message"
            :disabled="dynamicDisabled"
            :force-show-message="true"
            helper-message="Shown even when disabled"
            data-testid="ic-disabled"
          />
        </D1Group>

        <D1Group label="Hide, Match (Alphanumeric) & Skeleton">
          <D1InputCode
            :hide="true"
            label="Hidden PIN"
            placeholder="•"
            data-testid="ic-hide"
          />
          <D1InputCode
            v-model="alphanumericCode"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            label="Alphanumeric Coupon Code"
            data-testid="ic-alpha"
          />
          <DemoValue :value="alphanumericCode" />
          <D1Skeleton :active="true">
            <D1InputCode
              :is-skeleton="true"
              label="Loading Code"
              helper-message="Skeleton placeholder"
              data-testid="ic-skeleton"
            />
          </D1Skeleton>
        </D1Group>
      </D1Block>

      <D1Block label="Slots & Accessibility">
        <D1Group label="Custom #label Slot & ARIA IDs">
          <D1InputCode
            label-id="demo-ic-slot-only-label"
            helper-id="demo-ic-slot-only-helper"
            helper-message="Linked via aria-labelledby and aria-describedby"
            data-testid="ic-slot-only"
          >
            <template #label>
              <span>Custom <strong>Slotted</strong> Verification Code</span>
            </template>
          </D1InputCode>

          <D1InputCode
            label="Prefix: "
            label-id="demo-ic-slot-combined-label"
            data-testid="ic-slot-combined"
          >
            <template #label>
              <span>Combined Label Slot</span>
            </template>
          </D1InputCode>
        </D1Group>
      </D1Block>

      <D1Block label="Expose API, Events & Form">
        <D1Group label="Programmatic Control & Event Tracker">
          <DemoFlex>
            <D1Button label="Set 9876" data-testid="ic-btn-set" @click="callSet('9876')" />
            <D1Button label="Get Value" outline data-testid="ic-btn-get" @click="callGetValue" />
            <D1Button label="Reset" outline data-testid="ic-btn-reset" @click="callReset" />
            <D1Button label="Focus" outline data-testid="ic-btn-focus" @click="callFocus" />
          </DemoFlex>
          <D1InputCode
            ref="exposeReference"
            v-model="exposeCode"
            label="Expose Controlled"
            name="expose-otp"
            data-testid="ic-expose"
            @input="(value) => { exposeReadout = value; onEvent('input', value) }"
          />
          <DemoValue label="Model" :value="exposeCode" data-testid="ic-expose-model" />
          <DemoValue label="Readout" :value="exposeReadout" data-testid="ic-expose-readout" />
          <DemoValue label="Event" :value="eventName" data-testid="ic-event-log" />
        </D1Group>

        <D1Group label="Form Submission (Native FormData)">
          <form @submit.prevent="onFormSubmit">
            <D1InputCode
              v-model="formCode"
              name="form-otp"
              label="Form Verification Code"
              helper-message="Submits a single aggregated form-otp value via hidden input"
              data-testid="ic-form"
            />
            <DemoFlex>
              <D1Button label="Submit Code" type="submit" data-testid="ic-form-submit" />
              <D1Button label="Reset Form" outline type="button" data-testid="ic-form-reset" @click="onFormReset" />
            </DemoFlex>
          </form>
          <DemoValue label="Submitted" :value="formSubmitted" data-testid="ic-form-submitted" />
        </D1Group>
      </D1Block>

      <D1Block label="Boundary, Narrow Container & Lifecycle">
        <D1Group label="Narrow Container (max-width: 260px)">
          <DemoBox class="demo-input-code-page__narrow" data-testid="ic-narrow-box">
            <D1InputCode
              :length="6"
              label="Compact 6-digit OTP"
              placeholder="0"
              data-testid="ic-narrow"
            />
          </DemoBox>
        </D1Group>

        <D1Group label="Multilingual, RTL & XSS Escaping">
          <D1InputCode
            label="Mã xác thực / Код подтверждения 🔐"
            helper-message="Tiếng Việt, Кириллица и Emoji"
            data-testid="ic-i18n"
          />
          <DemoBox dir="rtl">
            <D1InputCode
              label="رمز التحقق"
              helper-message="أدخل الرمز المكون من 4 أرقام"
              data-testid="ic-rtl"
            />
          </DemoBox>
          <D1InputCode
            label="<img src=x onerror=alert(1)>"
            helper-message="<script>alert(1)</script>"
            data-testid="ic-xss"
          />
        </D1Group>

        <D1Group label="Lifecycle Toggle (v-if Mount/Unmount)">
          <DemoFlex>
            <D1Button
              :label="isMounted ? 'Unmount InputCode' : 'Mount InputCode'"
              data-testid="ic-toggle-mount"
              @click="isMounted = !isMounted"
            />
          </DemoFlex>
          <D1InputCode
            v-if="isMounted"
            label="Conditional OTP"
            helper-message="Mounted dynamically"
            data-testid="ic-conditional"
          />
        </D1Group>
      </D1Block>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-input-code-page {
  &__narrow {
    max-width: 260px;
  }
}
</style>
