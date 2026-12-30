<script setup lang="ts">
import { computed, ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const locales = ['en-US', 'ru-RU', 'de-DE', 'vi-VN', 'fr-FR', 'es-ES', 'zh-CN', 'ja-JP', 'ar-SA'] as const
const countries = ['VN', 'RU', 'US', 'GB', 'DE', 'FR', 'CN', 'JP', 'BR', 'IN', 'AE', 'KZ'] as const
const languages = ['vi', 'ru', 'en', 'de', 'fr', 'es', 'zh', 'ja', 'pt', 'hi', 'ar', 'kk'] as const
const values = ['VN', 'vi-VN', 'en-US', 'zh-Hant-TW', 'QQ', ''] as const

const reactiveValue = ref<string>('VN')
const reactiveType = ref<'country' | 'language'>('country')
const reactiveLanguage = ref<string>('en-US')
const reactiveFormatting = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const reactiveStateSummary = computed<string>(() => (
  `"${reactiveValue.value}" (${reactiveLanguage.value}, type=${reactiveType.value}, formatting=${String(reactiveFormatting.value)})`
))

const getNext = <Value extends string>(list: readonly Value[], current: string): Value => (
  list[(list.indexOf(current as Value) + 1) % list.length] as Value
)

const switchValue = (): void => {
  reactiveValue.value = getNext(values, reactiveValue.value)
}

const switchType = (): void => {
  reactiveType.value = reactiveType.value === 'country' ? 'language' : 'country'
}

const switchLanguage = (): void => {
  reactiveLanguage.value = getNext(locales, reactiveLanguage.value)
}

const toggleFormatting = (): void => {
  reactiveFormatting.value = !reactiveFormatting.value
}
</script>

<template>
  <D1Page label="FormattedGeo" class="demo-formatted-geo-page">
    <D1Section description="Inline text component that displays the name of a country, a language or a currency by its code">
      <D1Group label="Basic">
        <DemoFlex>
          <DemoBox size="sm" data-testid="basic-country">
            <D1FormattedGeo value="VN"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="basic-language">
            <D1FormattedGeo value="vi" type="language"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Country in Different Languages">
        <DemoFlex>
          <DemoBox v-for="locale in locales" :key="locale" size="sm" :dir="locale === 'ar-SA' ? 'rtl' : undefined">
            {{ locale }}: <D1FormattedGeo value="VN" :language="locale" :data-testid="'country-in-' + locale"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Language in Different Languages">
        <DemoFlex>
          <DemoBox v-for="locale in locales" :key="locale" size="sm" :dir="locale === 'ar-SA' ? 'rtl' : undefined">
            {{ locale }}: <D1FormattedGeo value="vi" type="language" :language="locale" :data-testid="'language-in-' + locale"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Countries">
        <DemoFlex>
          <DemoBox v-for="country in countries" :key="country" size="sm">
            {{ country }}: <D1FormattedGeo :value="country" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Languages">
        <DemoFlex>
          <DemoBox v-for="code in languages" :key="code" size="sm">
            {{ code }}: <D1FormattedGeo :value="code" type="language" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Currencies">
        <DemoFlex>
          <DemoBox size="sm">USD: <D1FormattedGeo value="USD" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">EUR: <D1FormattedGeo value="EUR" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">RUB: <D1FormattedGeo value="RUB" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">VND: <D1FormattedGeo value="VND" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">JPY: <D1FormattedGeo value="JPY" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">CNY: <D1FormattedGeo value="CNY" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">gbp: <D1FormattedGeo value="gbp" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">ZZZ: <D1FormattedGeo value="ZZZ" type="currency" language="en-US"/></DemoBox>
          <DemoBox size="sm">ru-RU: <D1FormattedGeo value="VND" type="currency" language="ru-RU"/></DemoBox>
          <DemoBox size="sm">vi-VN: <D1FormattedGeo value="VND" type="currency" language="vi-VN"/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Code Formats">
        <DemoFlex>
          <DemoBox size="sm">vn: <D1FormattedGeo value="vn" language="en-US"/></DemoBox>
          <DemoBox size="sm">vi-VN: <D1FormattedGeo value="vi-VN" language="en-US"/></DemoBox>
          <DemoBox size="sm">pt_BR: <D1FormattedGeo value="pt_BR" language="en-US"/></DemoBox>
          <DemoBox size="sm">zh-Hant-TW: <D1FormattedGeo value="zh-Hant-TW" language="en-US"/></DemoBox>
          <DemoBox size="sm">" us ": <D1FormattedGeo value=" us " language="en-US"/></DemoBox>
          <DemoBox size="sm">419: <D1FormattedGeo value="419" language="en-US"/></DemoBox>
          <DemoBox size="sm">ZZ: <D1FormattedGeo value="ZZ" language="en-US"/></DemoBox>
          <DemoBox size="sm">language vi-VN: <D1FormattedGeo value="vi-VN" type="language" language="en-US"/></DemoBox>
          <DemoBox size="sm">language en-GB: <D1FormattedGeo value="en-GB" type="language" language="en-US"/></DemoBox>
          <DemoBox size="sm">language zh-Hant: <D1FormattedGeo value="zh-Hant" type="language" language="en-US"/></DemoBox>
          <DemoBox size="sm">language CA: <D1FormattedGeo value="CA" type="language" language="en-US"/></DemoBox>
          <DemoBox size="sm">language fil: <D1FormattedGeo value="fil" type="language" language="en-US"/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Formatting Flag (Default vs Raw)">
        <DemoFlex>
          <DemoBox size="sm">
            <D1FormattedGeo value="vi-VN" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm" data-testid="raw-probe">
            <D1FormattedGeo value="vi-VN" language="en-US" :formatting="false"/>
          </DemoBox>
          <DemoBox size="sm">
            <D1FormattedGeo value="<img src=x onerror=alert(1)>" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Invalid Values">
        <DemoFlex>
          <DemoBox size="sm" data-testid="empty-probe">empty: <D1FormattedGeo value=""/></DemoBox>
          <DemoBox size="sm" data-testid="whitespace-probe">spaces: <D1FormattedGeo value="   "/></DemoBox>
          <DemoBox size="sm" data-testid="undefined-probe">undefined: <D1FormattedGeo :value="undefined"/></DemoBox>
          <DemoBox size="sm" data-testid="unknown-probe">QQ: <D1FormattedGeo value="QQ"/></DemoBox>
          <DemoBox size="sm" data-testid="unknown-language-probe">language qq: <D1FormattedGeo value="qq" type="language"/></DemoBox>
          <DemoBox size="sm" data-testid="name-probe">Vietnam: <D1FormattedGeo value="Vietnam"/></DemoBox>
          <DemoBox size="sm" data-testid="number-probe">12: <D1FormattedGeo value="12"/></DemoBox>
          <DemoBox size="sm" data-testid="custom-invalid-probe">
            N/A: <D1FormattedGeo value="N/A" value-invalid="no data"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Long Name in a Narrow Container">
        <DemoBox class="demo-formatted-geo-page__narrow" size="sm">
          <D1FormattedGeo value="GS" language="en-US"/>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility & Inline Context">
        <p class="d1-font--bodyMedium">
          The order ships from <D1FormattedGeo value="VN" language="en-US"/>,
          support speaks <D1FormattedGeo value="vi" type="language" language="en-US"/>
          and <D1FormattedGeo value="ru" type="language" language="ru-RU" lang="ru"/>.
        </p>
      </D1Group>

      <D1Group label="Reactive Controls">
        <DemoFlex>
          <D1Button label="Switch Value" primary @click="switchValue"/>
          <D1Button label="Switch Type" primary @click="switchType"/>
          <D1Button label="Switch Locale" primary @click="switchLanguage"/>
          <D1Button label="Toggle Formatting" secondary @click="toggleFormatting"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1FormattedGeo
            :value="reactiveValue"
            :type="reactiveType"
            :language="reactiveLanguage"
            :formatting="reactiveFormatting"
            data-testid="demo-formatted-geo-reactive"
          />
        </DemoBox>
        <DemoValue :value="reactiveStateSummary" label="State"/>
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
          <D1FormattedGeo value="VN"/>
        </DemoBox>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-formatted-geo-page {
  &__narrow {
    width: 100%;
    max-width: 160px;
  }
}
</style>
