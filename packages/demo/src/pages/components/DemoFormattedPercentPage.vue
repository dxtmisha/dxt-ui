<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedPercentProps } from '@dxtmisha/constructor/FormattedPercent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'ja-JP', 'zh-CN', 'ar-SA']
const values: FormattedPercentProps[] = [
  { value: 25 },
  { value: 0.25, ratio: true },
  { value: 33.3333 },
  { value: -5 },
  { value: 'abc' }
]

const index = ref<number>(0)
const language = ref<string>('en-US')
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedPercentProps>(() => values[index.value] ?? {})
const summary = computed<string>(() => (
  `${JSON.stringify(current.value)} (${language.value}), formatting=${String(formatting.value)}`
))

const switchValue = (): void => {
  index.value = (index.value + 1) % values.length
}

const switchLanguage = (): void => {
  language.value = locales[(locales.indexOf(language.value) + 1) % locales.length] ?? 'en-US'
}

const toggleFormatting = (): void => {
  formatting.value = !formatting.value
}
</script>

<template>
  <D1Page label="FormattedPercent" class="demo-formatted-percent-page">
    <D1Section description="Percentage">
      <D1Group label="Basic">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPercent :value="0"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="25"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent value="12.5"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="100"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="250"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="-5"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Ratio">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPercent :value="0.25" ratio/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="1" ratio/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="2.5" ratio/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Fraction Digits">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPercent :value="33.3333"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="33.3333" :fraction-digits="0"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="33.3333" :fraction-digits="4"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPercent :value="0.001"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Locales">
        <DemoFlex>
          <DemoBox size="sm" data-testid="locale-en-US">
            en-US: <D1FormattedPercent :value="1234.5" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ru-RU">
            ru-RU: <D1FormattedPercent :value="1234.5" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-de-DE">
            de-DE: <D1FormattedPercent :value="1234.5" language="de-DE"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-vi-VN">
            vi-VN: <D1FormattedPercent :value="1234.5" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ja-JP">
            ja-JP: <D1FormattedPercent :value="1234.5" language="ja-JP"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-zh-CN">
            zh-CN: <D1FormattedPercent :value="1234.5" language="zh-CN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ar-SA" dir="rtl">
            ar-SA: <D1FormattedPercent :value="1234.5" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedPercent :value="25" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedPercent value=""/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedPercent value="abc"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedPercent :value="Number.NaN" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-percent-page__narrow" size="sm">
          <D1FormattedPercent :value="999999999999999999"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedPercent :value="0"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedPercent
            v-bind="current"
            :language="language"
            :formatting="formatting"
            data-testid="demo-formatted-percent-reactive"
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
          <D1FormattedPercent :value="0"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-percent-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
