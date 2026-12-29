<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NumberOrString } from '@dxtmisha/functional'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const cases: { label: string, value?: NumberOrString, valueOld?: NumberOrString }[] = [
  { label: 'no old price', value: 750 },
  { label: 'discount 25%', value: 750, valueOld: 1000 },
  { label: 'old lower than current', value: 750, valueOld: 500 },
  { label: 'old equals current', value: 750, valueOld: 750 },
  { label: 'free, -100%', value: 0, valueOld: 100 },
  { label: 'rounding to 0%', value: 999, valueOld: 1000 },
  { label: 'almost 100%', value: 1, valueOld: 1000 },
  { label: 'strings', value: '75.5', valueOld: '100' },
  { label: 'fraction', value: 19.99, valueOld: 24.99 },
  { label: 'negative', value: -10, valueOld: 100 },
  { label: 'huge', value: 123456789012.5, valueOld: 223456789012.5 },
  { label: 'empty', value: '' },
  { label: 'undefined' },
  { label: 'not a number', value: 'N/A', valueOld: 'N/A2' }
]

const currencies = [
  { currency: 'USD', language: 'en-US' },
  { currency: 'EUR', language: 'de-DE' },
  { currency: 'RUB', language: 'ru-RU' },
  { currency: 'VND', language: 'vi-VN' },
  { currency: 'JPY', language: 'ja-JP' },
  { currency: 'EGP', language: 'ar-EG' }
]

const value = ref(750)
const valueOld = ref<number | undefined>(1000)
const currency = ref<string | undefined>('USD')
const language = ref('en-US')
const vertical = ref(false)
const oldBelow = ref(false)
const discountHide = ref(false)
const isSkeleton = ref(false)

const state = computed(() => `value=${value.value}, valueOld=${String(valueOld.value)}, currency=${String(currency.value)}, language=${language.value}`)
</script>

<template>
  <D1Page label="Price">
    <D1Section description="Current price, old price and the discount calculated from them. Every part has a slot.">
      <D1Group label="Values and discount boundaries">
        <DemoFlex>
          <DemoBox v-for="item in cases" :key="item.label" :data-testid="`demo-price-${item.label}`">
            <DemoValue :label="item.label" value=""/>
            <D1Price :value="item.value" :value-old="item.valueOld" currency="USD" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Currencies and locales, plus plain number without currency">
        <DemoFlex>
          <DemoBox v-for="item in currencies" :key="item.currency">
            <D1Price :value="1234.5" :value-old="2000" :currency="item.currency" :language="item.language"/>
          </DemoBox>
          <DemoBox><D1Price :value="1234.5" :value-old="2000" language="en-US"/></DemoBox>
          <DemoBox dir="rtl"><D1Price :value="1234.5" :value-old="2000" currency="SAR" language="ar-SA"/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Prefix, suffix, discount-hide, vertical">
        <DemoFlex>
          <DemoBox><D1Price :value="10" currency="USD" language="en-US" prefix="from" suffix="/ month"/></DemoBox>
          <DemoBox><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" discount-hide/></DemoBox>
          <DemoBox><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" prefix="from" suffix="/ month" vertical/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Old price: same line or below (adaptive, container)">
        <DemoFlex>
          <DemoBox>
            <DemoValue label="full" value=""/>
            <D1Price :value="750" :value-old="1000" currency="USD" language="en-US" data-testid="demo-price-full"/>
          </DemoBox>
          <DemoBox>
            <DemoValue label="oldBelowAlways" value=""/>
            <D1Price :value="750" :value-old="1000" currency="USD" language="en-US" adaptive="oldBelowAlways" data-testid="demo-price-below"/>
          </DemoBox>
          <DemoBox>
            <DemoValue label="oldBelowSm (screen)" value=""/>
            <D1Price :value="750" :value-old="1000" currency="USD" language="en-US" adaptive="oldBelowSm" data-testid="demo-price-screen"/>
          </DemoBox>
          <DemoBox style="width: 240px; container-type: inline-size">
            <DemoValue label="oldBelowSm (container 240px)" value=""/>
            <D1Price :value="750" :value-old="1000" currency="USD" language="en-US" container="oldBelowSm" data-testid="demo-price-container"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Attributes of the current and old price">
        <D1Price
          :value="750.5"
          :value-old="1000"
          language="en-US"
          :formatted-number-attrs="{ unit: 'kilogram', currency: '' }"
          :value-old-attrs="{ formatting: false }"
        />
      </D1Group>

      <D1Group label="All slots with slot data">
        <D1Price :value="750" :value-old="1000" currency="USD" language="en-US">
          <template #prefix="{ currency: code }">[prefix {{ code }}]</template>
          <template #value="{ value: current }">[value {{ current }}]</template>
          <template #old="{ valueOld: previous }">[old {{ previous }}]</template>
          <template #discount="{ discount }">[save {{ discount }}%]</template>
          <template #suffix>[suffix]</template>
          <template #default="{ discount }">[default {{ discount }}]</template>
        </D1Price>
      </D1Group>

      <D1Group label="Narrow container and skeleton">
        <DemoFlex>
          <DemoBox size="sm" style="width: 110px">
            <D1Price :value="123456789" :value-old="223456789" currency="USD" language="en-US" suffix="per very long period"/>
          </DemoBox>
          <DemoBox><D1Skeleton active><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" is-skeleton/></D1Skeleton></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Controls">
        <DemoFlex>
          <D1Button label="value +100" size="sm" outline @click="value += 100"/>
          <D1Button label="value -100" size="sm" outline @click="value -= 100"/>
          <D1Button label="old price on/off" size="sm" outline @click="valueOld = valueOld === undefined ? 1000 : undefined"/>
          <D1Button label="USD / VND / none" size="sm" outline @click="currency = currency === 'USD' ? 'VND' : currency === 'VND' ? undefined : 'USD'"/>
          <D1Button label="en-US / ru-RU" size="sm" outline @click="language = language === 'en-US' ? 'ru-RU' : 'en-US'"/>
          <D1Button label="vertical" size="sm" outline @click="vertical = !vertical"/>
          <D1Button label="old price below" size="sm" outline @click="oldBelow = !oldBelow"/>
          <D1Button label="discount-hide" size="sm" outline @click="discountHide = !discountHide"/>
          <D1Button label="skeleton" size="sm" outline @click="isSkeleton = !isSkeleton"/>
        </DemoFlex>
        <DemoBox>
          <D1Skeleton :active="isSkeleton">
            <D1Price
              :value="value"
              :value-old="valueOld"
              :currency="currency"
              :language="language"
              :vertical="vertical"
              :adaptive="oldBelow ? 'oldBelowAlways' : 'full'"
              :discount-hide="discountHide"
              :is-skeleton="isSkeleton"
              data-testid="demo-price-reactive"
            />
          </D1Skeleton>
        </DemoBox>
        <DemoValue label="State" :value="state"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
