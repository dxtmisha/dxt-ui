<script setup lang="ts">
import { computed, ref } from 'vue'
import type { GeoDate, NumberOrStringOrDate } from '@dxtmisha/functional-basic'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const types: GeoDate[] = ['full', 'datetime', 'date', 'year-month', 'year', 'month', 'day', 'day-month', 'time', 'hour-minute']
const locales = ['en-US', 'en-GB', 'de-DE', 'ru-RU', 'vi-VN', 'ja-JP', 'ar-EG']
const fixed = '2026-01-05T15:07:09'
const now = Date.now()
const day = 86400000

const offsets = [
  { label: '-5 seconds', value: now - 5000 },
  { label: '-3 minutes', value: now - 180000 },
  { label: '-2 hours', value: now - 7200000 },
  { label: '-1 day', value: now - day },
  { label: '-6 days', value: now - day * 6 },
  { label: '-40 days', value: now - day * 40 },
  { label: '-2 years', value: now - day * 731 },
  { label: '+1 day', value: now + day },
  { label: '+3 months', value: now + day * 92 }
]

const inputs: { label: string, value?: NumberOrStringOrDate }[] = [
  { label: 'Date object', value: new Date(Date.UTC(2026, 0, 5, 8, 7)) },
  { label: 'timestamp', value: 1767600000000 },
  { label: 'timestamp 0', value: 0 },
  { label: 'ISO with time', value: fixed },
  { label: 'ISO date only', value: '2026-01-05' },
  { label: 'ISO with Z', value: '2026-01-05T23:30:00Z' },
  { label: 'compact', value: '20260105' },
  { label: 'leap day', value: '2028-02-29' },
  { label: 'far past', value: '1900-01-01' },
  { label: 'far future', value: '2999-12-31' },
  { label: 'empty string', value: '' },
  { label: 'undefined' },
  { label: 'wrong text', value: 'not a date' },
  { label: 'invalid Date', value: new Date(Number.NaN) }
]

const value = ref<NumberOrStringOrDate>(fixed)
const type = ref<GeoDate>('date')
const language = ref('en-US')
const long = ref(false)
const hour24 = ref(false)
const relative = ref(false)
const limit = ref<number>()
const formatting = ref(true)
const isSkeleton = ref(false)

const next = <T>(list: T[], current: T): T => list[(list.indexOf(current) + 1) % list.length] as T
const state = computed(() => `value=${String(value.value)}, type=${type.value}, language=${language.value}, format=${long.value ? 'long' : 'default'}, hour24=${hour24.value}, relative=${relative.value}, relativeLimit=${limit.value ?? '-'}, formatting=${formatting.value}, skeleton=${isSkeleton.value}`)
</script>

<template>
  <D1Page label="FormattedDate">
    <D1Section description="Date, time and relative time in the chosen locale. Rendered as a time element with a datetime attribute.">
      <D1Group v-for="item in types" :key="item" :label="`type = ${item}`">
        <DemoFlex>
          <DemoBox v-for="locale in locales" :key="locale" size="sm" :data-testid="`demo-date-${item}-${locale}`">
            <DemoValue :label="locale" value=""/>
            <D1FormattedDate :value="fixed" :type="item" :language="locale"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Month styles, Intl options, 12 and 24 hours">
        <DemoFlex>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" format="numeric"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" format="2-digit"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" format="short"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" format="long"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" format="narrow"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" :format="{ weekday: 'long', month: 'long', day: 'numeric' }"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" type="hour-minute"/></DemoBox>
          <DemoBox size="sm"><D1FormattedDate :value="fixed" language="en-US" type="hour-minute" hour24/></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Input formats and invalid values">
        <DemoFlex>
          <DemoBox v-for="item in inputs" :key="item.label" size="sm" :data-testid="`demo-date-input-${item.label}`">
            <DemoValue :label="item.label" value=""/>
            <D1FormattedDate :value="item.value" type="datetime" language="en-US"/>
          </DemoBox>
          <DemoBox size="sm">
            <DemoValue label="value-invalid" value=""/>
            <D1FormattedDate value="abc" value-invalid="no date"/>
          </DemoBox>
          <DemoBox size="sm">
            <DemoValue label="formatting = false" value=""/>
            <D1FormattedDate value="2026-01-05" :formatting="false"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Relative time: without limit and with relative-limit = 7">
        <DemoFlex>
          <DemoBox v-for="item in offsets" :key="item.label" size="sm">
            <DemoValue :label="item.label" value=""/>
            <D1FormattedDate :value="item.value" language="en-US" relative/>
            <br>
            <D1FormattedDate :value="item.value" language="en-US" relative :relative-limit="7"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Global GeoRef language, inline text and RTL">
        <p class="d1-font--bodyMedium">
          Order placed on <D1FormattedDate :value="fixed"/> at <D1FormattedDate :value="fixed" type="hour-minute"/>.
        </p>
        <p class="d1-font--bodyMedium" dir="rtl">
          <D1FormattedDate :value="fixed" language="ar-EG" format="long"/>
        </p>
      </D1Group>

      <D1Group label="Skeleton">
        <DemoFlex>
          <DemoBox size="sm"><D1Skeleton active><D1FormattedDate :value="fixed" language="en-US" is-skeleton/></D1Skeleton></DemoBox>
          <DemoBox size="sm"><D1Skeleton active><D1FormattedDate :value="fixed" language="en-US" type="datetime" is-skeleton/></D1Skeleton></DemoBox>
          <DemoBox size="sm"><D1Skeleton active><D1FormattedDate :value="now - day" language="en-US" relative is-skeleton/></D1Skeleton></DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Controls">
        <DemoFlex>
          <D1Button label="type" size="sm" outline @click="type = next(types, type)"/>
          <D1Button label="language" size="sm" outline @click="language = next(locales, language)"/>
          <D1Button label="long month" size="sm" outline @click="long = !long"/>
          <D1Button label="hour24" size="sm" outline @click="hour24 = !hour24"/>
          <D1Button label="relative" size="sm" outline @click="relative = !relative"/>
          <D1Button label="limit 7 / none" size="sm" outline @click="limit = limit === undefined ? 7 : undefined"/>
          <D1Button label="formatting" size="sm" outline @click="formatting = !formatting"/>
          <D1Button label="skeleton" size="sm" outline @click="isSkeleton = !isSkeleton"/>
          <D1Button label="value = now" size="sm" secondary @click="value = new Date()"/>
          <D1Button label="value = fixed" size="sm" secondary @click="value = fixed"/>
          <D1Button label="value = ''" size="sm" secondary @click="value = ''"/>
          <D1Button label="value = wrong" size="sm" secondary @click="value = 'wrong'"/>
        </DemoFlex>
        <DemoBox size="sm">
          <D1Skeleton :active="isSkeleton">
            <D1FormattedDate
              :value="value"
              :type="type"
              :language="language"
              :format="long ? 'long' : undefined"
              :hour24="hour24"
              :relative="relative"
              :relative-limit="limit"
              :formatting="formatting"
              :is-skeleton="isSkeleton"
              data-testid="demo-date-reactive"
            />
          </D1Skeleton>
        </DemoBox>
        <DemoValue label="State" :value="state"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
