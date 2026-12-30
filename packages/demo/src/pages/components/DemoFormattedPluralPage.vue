<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedPluralProps } from '@dxtmisha/constructor/FormattedPlural'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'ja-JP', 'zh-CN', 'ar-SA']
const values: FormattedPluralProps[] = [
  { value: 1, words: 'file|files' },
  { value: 5, words: 'file|files' },
  { value: 1000000, words: 'file|files' },
  { value: 0, words: 'file|files' },
  { words: 'file|files' }
]

const index = ref<number>(0)
const language = ref<string>('en-US')
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedPluralProps>(() => values[index.value] ?? {})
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
  <D1Page label="FormattedPlural" class="demo-formatted-plural-page">
    <D1Section description="Number with a word in the matching plural form">
      <D1Group label="English">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPlural :value="0" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="1" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="2" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="5" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="21" words="file|files" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Russian">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPlural :value="0" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="1" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="2" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="5" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="11" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="21" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="22" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="25" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="101" words="файл|файла|файлов" language="ru-RU"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Other Cases">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedPlural :value="1.5" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural value="3" words="tệp" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedPlural :value="3"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Locales">
        <DemoFlex>
          <DemoBox size="sm" data-testid="locale-en-US">
            en-US: <D1FormattedPlural :value="1234567" words="file|files" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ru-RU">
            ru-RU: <D1FormattedPlural :value="1234567" words="file|files" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-de-DE">
            de-DE: <D1FormattedPlural :value="1234567" words="file|files" language="de-DE"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-vi-VN">
            vi-VN: <D1FormattedPlural :value="1234567" words="file|files" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ja-JP">
            ja-JP: <D1FormattedPlural :value="1234567" words="file|files" language="ja-JP"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-zh-CN">
            zh-CN: <D1FormattedPlural :value="1234567" words="file|files" language="zh-CN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ar-SA" dir="rtl">
            ar-SA: <D1FormattedPlural :value="1234567" words="file|files" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedPlural :value="5" words="file|files" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedPlural value="" words="file|files"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedPlural value="abc" words="file|files"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedPlural words="file|files" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-plural-page__narrow" size="sm">
          <D1FormattedPlural :value="123456789012" words="supercalifragilisticexpialidocious|supercalifragilisticexpialidocious"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedPlural :value="0" words="file|files" language="en-US"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedPlural
            v-bind="current"
            :language="language"
            :formatting="formatting"
            data-testid="demo-formatted-plural-reactive"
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
          <D1FormattedPlural :value="0" words="file|files" language="en-US"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-plural-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
