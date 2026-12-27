<script setup lang="ts">
import { ref } from 'vue'
import type { InputTimeExpose } from '@dxtmisha/constructor/InputTime'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()
const inputRef = ref<InputTimeExpose>()
const value = ref<string | undefined>('09:30')
const officeValue = ref<string | undefined>('08:00')
const secondsValue = ref<string | undefined>()
const closeOnConfirm = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const submitted = ref('')
const validity = ref('')

const onSubmit = (event: Event): void => {
  submitted.value = JSON.stringify(Object.fromEntries(new FormData(event.target as HTMLFormElement)))
  onEvent('submit', submitted.value)
}

const checkValidity = (): void => {
  validity.value = `${inputRef.value?.checkValidity()} ${inputRef.value?.getValidationMessage()}`
}
</script>

<template>
  <D1Page label="InputTime">
    <DemoLinkBlack/>

    <D1Section label="Controls">
      <DemoFlex>
        <D1Button label="closeOnConfirm" :secondary="!closeOnConfirm" @click="closeOnConfirm = !closeOnConfirm"/>
        <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
        <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
        <D1Button label="toOpen()" outline @click="inputRef?.toOpen()"/>
        <D1Button label="toFocus()" outline @click="inputRef?.toFocus()"/>
        <D1Button label="clear()" outline @click="inputRef?.clear()"/>
        <D1Button label="checkValidity()" outline @click="checkValidity"/>
      </DemoFlex>
      <DemoValue label="Validity" :value="validity"/>
    </D1Section>

    <D1Section label="1. v-model">
      <DemoBox>
        <D1InputTime
          ref="inputRef"
          v-model="value"
          label="Meeting time"
          locale="en-US"
          required
          :close-on-confirm="closeOnConfirm"
          :disabled="isDisabled"
          :readonly="isReadonly"
          @confirm="time => onEvent('confirm', time)"
          @cancel="onEvent('cancel')"
        />
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(value)"/>
    </D1Section>

    <D1Section label="2. Form, min and max, seconds">
      <DemoBox>
        <form @submit.prevent="onSubmit">
          <DemoFlex direction="column">
            <D1InputTime
              v-model="officeValue"
              name="office"
              label="Office hours 09:00 – 18:00"
              locale="ru-RU"
              min="09:00"
              max="18:00"
              required
            />
            <D1InputTime
              v-model="secondsValue"
              name="precise"
              label="With seconds"
              placeholder="Choose time"
              locale="ru-RU"
              show-seconds
            />
            <D1Button type="submit" label="Submit" primary/>
          </DemoFlex>
        </form>
      </DemoBox>
      <DemoValue label="Submitted" :value="submitted"/>
    </D1Section>
  </D1Page>
</template>
