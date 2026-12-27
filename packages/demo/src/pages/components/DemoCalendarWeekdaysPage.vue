<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarWeekdayItem, CalendarWeekdaysExpose } from '@dxtmisha/constructor/CalendarWeekdays'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type WeekdayFormatOption = 'narrow' | 'short' | 'long'

const weekdaysRef = ref<CalendarWeekdaysExpose>()
const selectedLocale = ref<string>('en-GB')
const selectedFormat = ref<WeekdayFormatOption>('short')
const selectedFirstDay = ref<0 | 1 | 2 | 3 | 4 | 5 | 6>(1)
const isSkeleton = ref(false)
const isCardSkeleton = ref(true)
const isRtl = ref(false)
const isMounted = ref(true)
const exposedList = ref<string>('not requested')

const customWeekdays: readonly CalendarWeekdayItem[] = [
  { label: 'Mo', fullLabel: 'Monday Custom', weekday: 1 },
  { label: 'Tu', fullLabel: 'Tuesday Custom', weekday: 2 },
  { label: 'We', fullLabel: 'Wednesday Custom', weekday: 3 },
  { label: 'Th', fullLabel: 'Thursday Custom', weekday: 4 },
  { label: 'Fr', fullLabel: 'Friday Custom', weekday: 5 },
  { label: 'Sa', fullLabel: 'Saturday Custom', weekday: 6 },
  { label: 'Su', fullLabel: 'Sunday Custom', weekday: 0 }
]

const inspectList = (): void => {
  const list = weekdaysRef.value?.getList() ?? []
  exposedList.value = list.map(item => `${item.weekday}:${item.label} (${item.fullLabel})`).join(', ')
}
</script>

<template>
  <D1Page label="CalendarWeekdays">
    <D1Section label="Interactive Controls">
      <div class="demo-calendar-weekdays__controls">
        <DemoFlex>
          <D1Button label="en-GB" :secondary="selectedLocale !== 'en-GB'" @click="selectedLocale = 'en-GB'"/>
          <D1Button label="en-US" :secondary="selectedLocale !== 'en-US'" @click="selectedLocale = 'en-US'"/>
          <D1Button label="ru-RU" :secondary="selectedLocale !== 'ru-RU'" @click="selectedLocale = 'ru-RU'"/>
          <D1Button label="vi-VN" :secondary="selectedLocale !== 'vi-VN'" @click="selectedLocale = 'vi-VN'"/>
          <D1Button label="ar-SA" :secondary="selectedLocale !== 'ar-SA'" @click="selectedLocale = 'ar-SA'"/>
          <D1Button label="ja-JP" :secondary="selectedLocale !== 'ja-JP'" @click="selectedLocale = 'ja-JP'"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="narrow" :secondary="selectedFormat !== 'narrow'" @click="selectedFormat = 'narrow'"/>
          <D1Button label="short" :secondary="selectedFormat !== 'short'" @click="selectedFormat = 'short'"/>
          <D1Button label="long" :secondary="selectedFormat !== 'long'" @click="selectedFormat = 'long'"/>
          <D1Button label="Sun (0)" :secondary="selectedFirstDay !== 0" @click="selectedFirstDay = 0"/>
          <D1Button label="Mon (1)" :secondary="selectedFirstDay !== 1" @click="selectedFirstDay = 1"/>
          <D1Button label="Wed (3)" :secondary="selectedFirstDay !== 3" @click="selectedFirstDay = 3"/>
          <D1Button label="Fri (5)" :secondary="selectedFirstDay !== 5" @click="selectedFirstDay = 5"/>
          <D1Button label="Sat (6)" :secondary="selectedFirstDay !== 6" @click="selectedFirstDay = 6"/>
          <D1Button label="Skeleton" :secondary="!isSkeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mounted" :secondary="!isMounted" @click="isMounted = !isMounted"/>
          <D1Button label="getList()" outline @click="inspectList"/>
        </DemoFlex>
      </div>
    </D1Section>

    <D1Section label="1. Controlled Preview & Expose">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Skeleton :active="isSkeleton">
          <div role="grid" aria-label="Interactive weekdays preview" class="demo-calendar-weekdays__container">
            <D1CalendarWeekdays
              v-if="isMounted"
              ref="weekdaysRef"
              :locale="selectedLocale"
              :weekday-format="selectedFormat"
              :first-day-of-week="selectedFirstDay"
              is-skeleton
            />
          </div>
        </D1Skeleton>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Locale" :value="selectedLocale"/>
        <DemoValue label="Format" :value="selectedFormat"/>
        <DemoValue label="First Day" :value="String(selectedFirstDay)"/>
        <DemoValue label="getList()" :value="exposedList"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. Format Comparison (narrow / short / long)">
      <DemoBox>
        <div class="demo-calendar-weekdays__stack" role="grid" aria-label="Format comparison">
          <div class="demo-calendar-weekdays__item">
            <span class="demo-calendar-weekdays__label">narrow (en-GB, Mon)</span>
            <D1CalendarWeekdays locale="en-GB" weekday-format="narrow" :first-day-of-week="1"/>
          </div>
          <div class="demo-calendar-weekdays__item">
            <span class="demo-calendar-weekdays__label">short (en-GB, Mon)</span>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short" :first-day-of-week="1"/>
          </div>
          <div class="demo-calendar-weekdays__item">
            <span class="demo-calendar-weekdays__label">long (en-GB, Mon)</span>
            <D1CalendarWeekdays locale="en-GB" weekday-format="long" :first-day-of-week="1"/>
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="3. Locales, RTL & Skeleton Side-by-Side">
      <div class="demo-calendar-weekdays__grid-2">
        <DemoBox>
          <div class="demo-calendar-weekdays__stack" role="grid" aria-label="Multilingual weekdays">
            <div class="demo-calendar-weekdays__item">
              <span class="demo-calendar-weekdays__label">ru-RU (Mon, short)</span>
              <D1CalendarWeekdays locale="ru-RU" weekday-format="short" :first-day-of-week="1"/>
            </div>
            <div class="demo-calendar-weekdays__item">
              <span class="demo-calendar-weekdays__label">vi-VN (Mon, short)</span>
              <D1CalendarWeekdays locale="vi-VN" weekday-format="short" :first-day-of-week="1"/>
            </div>
            <div class="demo-calendar-weekdays__item">
              <span class="demo-calendar-weekdays__label">ja-JP (Sun, narrow)</span>
              <D1CalendarWeekdays locale="ja-JP" weekday-format="narrow" :first-day-of-week="0"/>
            </div>
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-weekdays__stack" role="grid" aria-label="RTL and Skeleton">
            <div class="demo-calendar-weekdays__item" dir="rtl">
              <span class="demo-calendar-weekdays__label">ar-SA (RTL, Sat, short)</span>
              <D1CalendarWeekdays locale="ar-SA" weekday-format="short" :first-day-of-week="6"/>
            </div>
            <div class="demo-calendar-weekdays__item">
              <DemoFlex>
                <span class="demo-calendar-weekdays__label">Skeleton (D1Skeleton :active)</span>
                <D1Button :label="isCardSkeleton ? 'Disable' : 'Enable'" size="xs" outline @click="isCardSkeleton = !isCardSkeleton"/>
              </DemoFlex>
              <D1Skeleton :active="isCardSkeleton">
                <D1CalendarWeekdays locale="en-GB" weekday-format="short" is-skeleton/>
              </D1Skeleton>
            </div>
            <div class="demo-calendar-weekdays__narrow">
              <span class="demo-calendar-weekdays__label">Narrow container (220px)</span>
              <D1CalendarWeekdays locale="en-GB" weekday-format="narrow"/>
            </div>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="4. Custom Weekdays & Default Slot (#default)">
      <DemoBox>
        <div class="demo-calendar-weekdays__container" role="grid" aria-label="Custom weekdays">
          <D1CalendarWeekdays :weekdays="customWeekdays">
            <template #default="{ item }">
              <strong :class="{ 'demo-calendar-weekdays__weekend': item.weekday === 0 || item.weekday === 6 }">
                {{ item.label }}
              </strong>
            </template>
          </D1CalendarWeekdays>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-calendar-weekdays {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__container {
    max-width: 420px;
  }

  &__narrow {
    max-width: 220px;
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-x);
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-md);
    max-width: 680px;
  }

  &__item {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-x);
  }

  &__label {
    font-size: var(--d1-sys-font-size-xs);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__weekend {
    @include ui.color(var(--d1-sys-palette-error), var(--d1-sys-opacity-surface-high));
  }
}
</style>
