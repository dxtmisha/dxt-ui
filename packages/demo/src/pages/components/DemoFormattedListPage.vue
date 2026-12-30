<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedListProps } from '@dxtmisha/constructor/FormattedList'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'ja-JP', 'zh-CN', 'ar-SA']
const values: FormattedListProps[] = [
  { value: ['A', 'B', 'C'] },
  { value: ['A', 'B'], type: 'disjunction' },
  { value: ['A', 'B', 'C'], format: 'short' },
  { value: ['A'] },
  { value: [] }
]

const index = ref<number>(0)
const language = ref<string>('en-US')
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedListProps>(() => values[index.value] ?? {})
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
  <D1Page label="FormattedList" class="demo-formatted-list-page">
    <D1Section description="List of items by the rules of the language">
      <D1Group label="Types">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedList :value="['Hanoi', 'Da Nang', 'Hue']" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['Hanoi', 'Da Nang', 'Hue']" type="disjunction" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['5 ft', '7 in']" type="unit" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Length">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', 'B', 'C']" format="long" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', 'B', 'C']" format="short" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', 'B', 'C']" format="narrow" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Item Count">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedList :value="['A']"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', 'B']"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', '', 'B']"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedList :value="['A', 'B', 'C', 'D', 'E', 'F', 'G']"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Locales">
        <DemoFlex>
          <DemoBox size="sm" data-testid="locale-en-US">
            en-US: <D1FormattedList :value="['A', 'B', 'C']" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ru-RU">
            ru-RU: <D1FormattedList :value="['A', 'B', 'C']" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-de-DE">
            de-DE: <D1FormattedList :value="['A', 'B', 'C']" language="de-DE"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-vi-VN">
            vi-VN: <D1FormattedList :value="['A', 'B', 'C']" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ja-JP">
            ja-JP: <D1FormattedList :value="['A', 'B', 'C']" language="ja-JP"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-zh-CN">
            zh-CN: <D1FormattedList :value="['A', 'B', 'C']" language="zh-CN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ar-SA" dir="rtl">
            ar-SA: <D1FormattedList :value="['A', 'B', 'C']" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedList :value="['A', 'B']" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedList :value="[]"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedList :value="undefined"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedList :value="['', '']" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-list-page__narrow" size="sm">
          <D1FormattedList :value="['Supercalifragilisticexpialidocious', 'Pneumonoultramicroscopicsilicovolcanoconiosis']"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedList :value="['Hanoi', 'Da Nang', 'Hue']" language="en-US"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedList
            v-bind="current"
            :language="language"
            :formatting="formatting"
            data-testid="demo-formatted-list-reactive"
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
          <D1FormattedList :value="['Hanoi', 'Da Nang', 'Hue']" language="en-US"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-list-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
