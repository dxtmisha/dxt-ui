<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FormattedNameProps } from '@dxtmisha/constructor/FormattedName'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'ja-JP', 'zh-CN', 'ar-SA']
const values: FormattedNameProps[] = [
  { first: 'John', last: 'Doe' },
  { first: 'Иван', surname: 'Сергеевич', last: 'Петров' },
  { first: 'Văn', last: 'Nguyễn' },
  { last: 'Doe' },
  {}
]

const index = ref<number>(0)
const language = ref<string>('en-US')
const formatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const current = computed<FormattedNameProps>(() => values[index.value] ?? {})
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
  <D1Page label="FormattedName" class="demo-formatted-name-page">
    <D1Section description="Full name in the order accepted in the country">
      <D1Group label="Basic">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedName first="John" last="Doe" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName first="Иван" surname="Сергеевич" last="Петров" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName first="Văn" last="Nguyễn" language="vi-VN"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Initials">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedName first="John" last="Doe" short language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName first="Иван" surname="Сергеевич" last="Петров" short language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName first="John" surname="Ronald" last="Tolkien" short language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Partial">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedName last="Doe"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName first="John"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedName surname="Сергеевич" first="Иван" language="ru-RU"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Locales">
        <DemoFlex>
          <DemoBox size="sm" data-testid="locale-en-US">
            en-US: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ru-RU">
            ru-RU: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="ru-RU"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-de-DE">
            de-DE: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="de-DE"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-vi-VN">
            vi-VN: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="vi-VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ja-JP">
            ja-JP: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="ja-JP"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-zh-CN">
            zh-CN: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="zh-CN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="locale-ar-SA" dir="rtl">
            ar-SA: <D1FormattedName first="Văn" surname="Thị" last="Nguyễn" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag">
        <DemoFlex>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedName first="John" last="Doe" language="ru-RU" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Empty and Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="invalid-0">
            <D1FormattedName />
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-1">
            <D1FormattedName first="   "/>
          </DemoBox>
          <DemoBox size="sm" data-testid="invalid-2">
            <D1FormattedName value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Value in a Narrow Container">
        <DemoBox class="demo-formatted-name-page__narrow" size="sm">
          <D1FormattedName first="Wolfeschlegelsteinhausenbergerdorff" last="Featherstonehaugh-Cholmondeley"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          Inline in a sentence: <D1FormattedName first="John" last="Doe" language="en-US"/>, and the text continues after it.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedName
            v-bind="current"
            :language="language"
            :formatting="formatting"
            data-testid="demo-formatted-name-reactive"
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
          <D1FormattedName first="John" last="Doe" language="en-US"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-name-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
    overflow-wrap: anywhere;
  }
}
</style>
