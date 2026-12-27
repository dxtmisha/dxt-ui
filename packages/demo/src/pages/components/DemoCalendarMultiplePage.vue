<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '@dxtmisha/constructor/Calendar'
import type {
  CalendarMultipleExpose,
  CalendarMultipleResolvedLayout
} from '@dxtmisha/constructor/CalendarMultiple'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type AdaptiveOption = 'desktop' | 'mobileAlways' | 'mobileSm' | 'mobileMd' | 'mobileLg'

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const { onEvent } = useDemoEvent()
const multipleRef = ref<CalendarMultipleExpose>()
const rangeValue = ref<CalendarValue>(['2026-05-24', '2026-06-05'])
const mobileRange = ref<CalendarValue>(['2026-05-10', '2026-05-22'])
const singleModeValue = ref<CalendarValue>('2026-05-14')
const adaptiveMode = ref<AdaptiveOption>('mobileSm')
const columns = ref<number>(2)
const viewDate = ref<string>('2026-05-01')
const locale = ref<string>('en-GB')
const palette = ref<'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | undefined>(undefined)
const isRange = ref(true)
const showWeekdays = ref(true)
const showOutsideDays = ref(false)
const fixedWeeks = ref(false)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isSkeleton = ref(false)
const isRtl = ref(false)
const isMounted = ref(true)
const resolvedLayout = ref<CalendarMultipleResolvedLayout>('desktop')
const lastEvent = ref('none')
const exposeSnapshot = ref('none')
const eventLog = ref<EventLogEntry[]>([])

const locales = ['en-GB', 'en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Violet', value: 'violet' as const },
  { label: 'Rose', value: 'rose' as const },
  { label: 'Amber', value: 'amber' as const }
]
const eventDates = new Set(['2026-05-14', '2026-05-24', '2026-06-05', '2026-06-15'])

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
  lastEvent.value = `${name}: ${payload}`
  onEvent(lastEvent.value)
}

const onLayoutChange = (layout: CalendarMultipleResolvedLayout): void => {
  resolvedLayout.value = layout
  recordEvent('layoutChange', layout)
}

const onSelect = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('select', JSON.stringify(value))
}

const onHover = (_event: CalendarDayEvent, date: CalendarDateString | undefined): void => {
  recordEvent('hover', date ?? 'undefined')
}

const readExpose = (): void => {
  exposeSnapshot.value = `value=${JSON.stringify(multipleRef.value?.getValue())} | viewDate=${multipleRef.value?.getViewDate()} | layout=${multipleRef.value?.getResolvedLayout()}`
  recordEvent('expose.read', exposeSnapshot.value)
}

const clearLog = (): void => {
  eventLog.value = []
}
</script>

<template>
  <D1Page label="CalendarMultiple">
    <D1Section label="Interactive Controls">
      <div class="demo-calendar-multiple__controls">
        <DemoFlex>
          <D1Button label="mobileSm" :secondary="adaptiveMode !== 'mobileSm'" @click="adaptiveMode = 'mobileSm'"/>
          <D1Button label="mobileMd" :secondary="adaptiveMode !== 'mobileMd'" @click="adaptiveMode = 'mobileMd'"/>
          <D1Button label="mobileLg" :secondary="adaptiveMode !== 'mobileLg'" @click="adaptiveMode = 'mobileLg'"/>
          <D1Button label="desktop" :secondary="adaptiveMode !== 'desktop'" @click="adaptiveMode = 'desktop'"/>
          <D1Button label="mobileAlways" :secondary="adaptiveMode !== 'mobileAlways'" @click="adaptiveMode = 'mobileAlways'"/>
          <D1Button label="1 col" :secondary="columns !== 1" @click="columns = 1"/>
          <D1Button label="2 cols" :secondary="columns !== 2" @click="columns = 2"/>
          <D1Button label="3 cols" :secondary="columns !== 3" @click="columns = 3"/>
          <D1Button label="prevMonth()" outline @click="multipleRef?.previousMonth()"/>
          <D1Button label="nextMonth()" outline @click="multipleRef?.nextMonth()"/>
          <D1Button label="setViewDate(Jul)" outline @click="multipleRef?.setViewDate('2026-07-01')"/>
          <D1Button label="clear()" outline @click="multipleRef?.clear()"/>
          <D1Button label="Read Expose" outline @click="readExpose"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Range" :secondary="!isRange" @click="isRange = !isRange"/>
          <D1Button label="Weekdays" :secondary="!showWeekdays" @click="showWeekdays = !showWeekdays"/>
          <D1Button label="Outside Days" :secondary="!showOutsideDays" @click="showOutsideDays = !showOutsideDays"/>
          <D1Button label="Fixed Weeks" :secondary="!fixedWeeks" @click="fixedWeeks = !fixedWeeks"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="Skeleton" :secondary="!isSkeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mounted" :secondary="!isMounted" @click="isMounted = !isMounted"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="loc in locales"
            :key="loc"
            :label="loc"
            size="sm"
            :secondary="locale !== loc"
            @click="locale = loc"
          />
          <D1Button
            v-for="item in palettes"
            :key="item.label"
            :label="item.label"
            size="sm"
            :secondary="palette !== item.value"
            @click="palette = item.value"
          />
          <D1Button label="Clear Log" size="sm" outline @click="clearLog"/>
        </DemoFlex>
      </div>
    </D1Section>

    <D1Section label="1. Responsive Multi-Month Range (Controlled)">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Skeleton :active="isSkeleton">
          <div class="demo-calendar-multiple__wrap" :class="{ 'demo-calendar-multiple__wrap--mobile': adaptiveMode === 'mobileAlways' }">
          <D1CalendarMultiple
            v-if="isMounted"
            ref="multipleRef"
            v-model="rangeValue"
            v-model:view-date="viewDate"
            :range="isRange"
            :adaptive="adaptiveMode"
            :columns="columns"
            :mobile-window-size="5"
            today="2026-05-14"
            :locale="locale"
            :palette="palette"
            :show-weekdays="showWeekdays"
            :show-outside-days="showOutsideDays"
            :fixed-weeks="fixedWeeks"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :is-skeleton="isSkeleton"
            @select="onSelect"
            @hover="onHover"
            @layout-change="onLayoutChange"
          />
          </div>
        </D1Skeleton>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Range" :value="JSON.stringify(rangeValue)"/>
        <DemoValue label="View Date" :value="viewDate"/>
        <DemoValue label="Resolved Layout" :value="resolvedLayout"/>
        <DemoValue label="Last Event" :value="lastEvent"/>
        <DemoValue label="Expose" :value="exposeSnapshot"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. Mobile Sticky Weekdays & Infinite Scroll + Bounded min/max">
      <div class="demo-calendar-multiple__grid-2">
        <DemoBox>
          <div class="demo-calendar-multiple__caption">adaptive="mobileAlways" (ru-RU, min 2026-03-01 .. max 2026-09-30)</div>
          <div class="demo-calendar-multiple__mobile-preview">
            <D1CalendarMultiple
              v-model="mobileRange"
              adaptive="mobileAlways"
              :mobile-window-size="5"
              view-date="2026-05-01"
              today="2026-05-14"
              min="2026-03-01"
              max="2026-09-30"
              locale="ru-RU"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-multiple__caption">Single mode (range=false) + Skeleton & Palette emerald</div>
          <div class="demo-calendar-multiple__mobile-preview">
            <D1CalendarMultiple
              v-model="singleModeValue"
              :range="false"
              adaptive="desktop"
              :columns="1"
              view-date="2026-05-01"
              today="2026-05-14"
              palette="emerald"
              locale="en-GB"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="3. Custom Slots (#monthTitle, #dayExtra) & RTL (ar-SA)">
      <div class="demo-calendar-multiple__grid-2">
        <DemoBox>
          <div class="demo-calendar-multiple__caption">Custom #monthTitle badge & #dayExtra dots (palette="rose")</div>
          <div class="demo-calendar-multiple__wrap">
            <D1CalendarMultiple
              :value="['2026-05-24', '2026-06-05']"
              adaptive="desktop"
              :columns="2"
              view-date="2026-05-01"
              today="2026-05-14"
              palette="rose"
              locale="en-GB"
            >
              <template #monthTitle="{ label, year }">
                <span class="demo-calendar-multiple__custom-title">{{ label }} · {{ year }}</span>
              </template>
              <template #dayExtra="{ item }">
                <span v-if="eventDates.has(item.value)" class="demo-calendar-multiple__dot"/>
              </template>
            </D1CalendarMultiple>
          </div>
        </DemoBox>

        <DemoBox dir="rtl">
          <div class="demo-calendar-multiple__caption">Arabic RTL (ar-SA, 2 cols, mirrored arrows)</div>
          <div class="demo-calendar-multiple__wrap">
            <D1CalendarMultiple
              :value="['2026-05-24', '2026-06-05']"
              adaptive="desktop"
              :columns="2"
              view-date="2026-05-01"
              today="2026-05-14"
              locale="ar-SA"
              :first-day-of-week="6"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-calendar-multiple__hint">No events yet. Navigate months, switch layouts, or select a range.</div>
        <div v-else class="demo-calendar-multiple__log">
          <div v-for="entry in eventLog" :key="entry.index">#{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}</div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-calendar-multiple {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__wrap {
    max-width: 960px;
    width: 100%;

    &--mobile {
      max-width: 340px;
    }
  }

  &__mobile-preview {
    max-width: 340px;
    width: 100%;
  }

  &__caption {
    font-size: var(--d1-sys-font-size-xs);
    font-weight: var(--d1-sys-font-weight-medium);
    margin-bottom: var(--d1-sys-spacing-sm);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__custom-title {
    font-weight: var(--d1-sys-font-weight-semibold);
  }

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: var(--d1-sys-rounded-full);
    @include ui.paletteBackground(var(--d1-sys-palette-primary));
    transform: translateY(11px);
  }

  &__hint {
    font-size: var(--d1-sys-font-size-xs);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__log {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-x);
    font-family: monospace;
    font-size: var(--d1-sys-font-size-xs);
  }
}
</style>
