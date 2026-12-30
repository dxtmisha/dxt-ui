<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedPhoneProps } from '@dxtmisha/constructor/FormattedPhone'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const values: FormattedPhoneProps[] = [
  { value: '84912345678' },
  { value: 79991234567 },
  { value: '14155552671' },
  { value: '49' },
  {}
]

const index = ref<number>(0)
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedPhoneProps>(() => values[index.value] ?? {})
const summary = computed<string>(() => (
  `${JSON.stringify(current.value)}, formatting=${String(formatting.value)}`
))

const switchValue = (): void => {
  index.value = (index.value + 1) % values.length
}

const toggleFormatting = (): void => {
  formatting.value = !formatting.value
}
</script>

<template>
  <D1Page label="FormattedPhone" class="demo-formatted-phone-page">
    <D1Section description="Phone number by the mask of its country">
      <D1Group label="Countries">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPhone value="84912345678"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="79991234567"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="14155552671"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="442079460958"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="4930123456"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="81312345678"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="8613912345678"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="971501234567"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Input Formats">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPhone value="+84 912 345 678"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="+7 (999) 123-45-67"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone :value="84912345678"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Incomplete and Unknown">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPhone value="8491"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="000123"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPhone value="1234567890123456789"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedPhone value="84912345678" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedPhone value=""/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedPhone value="abc"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedPhone value="+" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-phone-page__narrow" size="sm">
          <D1FormattedPhone value="1234567890123456789012345678901234567890"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedPhone value="84912345678"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedPhone
            v-bind="current"
            :formatting="formatting"
            data-testid="demo-formatted-phone-reactive"
          />
        </DemoBox>
        <DemoValue :value="summary" label="State"/>
      </D1Group>

      <D1Group label="Lifecycle & Conditional Mount">
        <DemoFlex>
          <D1Button
            label="Toggle Mount"
            size="sm"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
        </DemoFlex>
        <DemoBox v-if="isLifecycleMounted" size="sm">
          <D1FormattedPhone value="84912345678"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-phone-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
