<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedFileSizeProps } from '@dxtmisha/constructor/FormattedFileSize'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'ja-JP', 'zh-CN', 'ar-SA']
const values: FormattedFileSizeProps[] = [
  { value: 1536 },
  { value: 5242880 },
  { value: 3, unit: 'gigabyte' },
  { value: 0 },
  { value: 'abc' }
]

const index = ref<number>(0)
const language = ref<string>('en-US')
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedFileSizeProps>(() => values[index.value] ?? {})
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
  <D1Page label="FormattedFileSize" class="demo-formatted-file-size-page">
    <D1Section description="File size in a readable unit">
      <D1Group label="Automatic Unit">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="0"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="512"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1024"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1536"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1048576"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="5242880"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1073741824"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1099511627776"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1125899906842624"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize value="2048"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Source Unit">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1.5" unit="kilobyte"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="2048" unit="megabyte"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="3" unit="gigabyte"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="4" unit="terabyte"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="2" unit="petabyte"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Boundaries">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="1025"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="-1536"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedFileSize :value="0.5"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Locales">
        <DemoFlex>
          <DemoBox size="sm" data-testid="locale-en-US">
            en-US: <D1FormattedFileSize :value="1536000" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ru-RU">
            ru-RU: <D1FormattedFileSize :value="1536000" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-de-DE">
            de-DE: <D1FormattedFileSize :value="1536000" language="de-DE"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-vi-VN">
            vi-VN: <D1FormattedFileSize :value="1536000" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ja-JP">
            ja-JP: <D1FormattedFileSize :value="1536000" language="ja-JP"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-zh-CN">
            zh-CN: <D1FormattedFileSize :value="1536000" language="zh-CN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ar-SA" dir="rtl">
            ar-SA: <D1FormattedFileSize :value="1536000" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedFileSize :value="1536" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedFileSize value=""/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedFileSize value="abc"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedFileSize :value="Number.NaN" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-file-size-page__narrow" size="sm">
          <D1FormattedFileSize :value="999999999999999999999"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedFileSize :value="0"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedFileSize
            v-bind="current"
            :language="language"
            :formatting="formatting"
            data-testid="demo-formatted-file-size-reactive"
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
          <D1FormattedFileSize :value="0"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-file-size-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
