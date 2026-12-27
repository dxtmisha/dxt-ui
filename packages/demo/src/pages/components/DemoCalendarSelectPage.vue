<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '@dxtmisha/constructor/Calendar'
import type {
  CalendarSelectExpose,
  CalendarSelectViewEvent,
  CalendarSelectViewMode
} from '@dxtmisha/constructor/CalendarSelect'
import type { CalendarWeekdayFormat } from '@dxtmisha/constructor/CalendarWeekdays'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const { onEvent } = useDemoEvent()

// Section 1: Interactive sandbox
const selectRef = ref<CalendarSelectExpose>()
const selectedValue = ref<CalendarValue>('2026-05-14')
const viewMode = ref<CalendarSelectViewMode>('days')
const viewDate = ref<string>('2026-05-01')
const locale = ref<string>('en-GB')
const firstDayOfWeek = ref<number | undefined>(undefined)
const weekdayFormat = ref<CalendarWeekdayFormat>('narrow')
const palette = ref<'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | undefined>(undefined)
const showToday = ref(true)
const showWeekdays = ref(true)
const showOutsideDays = ref(true)
const fixedWeeks = ref(false)
const allowOutsideSelection = ref(false)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isSkeleton = ref(false)
const isCardSkeleton = ref(true)
const isRtl = ref(false)
const isMounted = ref(true)
const lastViewEvent = ref('none')
const exposeSnapshot = ref('none')
const eventLog = ref<EventLogEntry[]>([])

// Section 3: Range & Bounds
const rangeValue = ref<CalendarValue>(['2026-05-10', '2026-05-16'])
const rangeHovered = ref<CalendarDateString | undefined>(undefined)
const boundedValue = ref<CalendarValue>('2026-05-14')

// Section 6: Custom slots
const slotsValue = ref<CalendarValue>('2026-05-14')
const slotsViewMode = ref<CalendarSelectViewMode>('days')
const slotsViewDate = ref<string>('2026-05-01')
const slotsRef = ref<CalendarSelectExpose>()
const eventDates = new Set(['2026-05-05', '2026-05-10', '2026-05-14', '2026-05-20', '2026-05-28'])

// Section 7: RTL & Narrow
const rtlValue = ref<CalendarValue>(['2026-05-11', '2026-05-17'])
const narrowValue = ref<CalendarValue>('2026-05-14')

const locales = ['en-GB', 'en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const weekdayFormats: CalendarWeekdayFormat[] = ['narrow', 'short', 'long']
const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Violet', value: 'violet' as const },
  { label: 'Rose', value: 'rose' as const },
  { label: 'Amber', value: 'amber' as const }
]

const isWeekendOrBlocked = (date: CalendarDateString): boolean => {
  const [year, month, day] = date.split('-').map(Number)
  const dayOfWeek = new Date(year, month - 1, day).getDay()
  return dayOfWeek === 0 || dayOfWeek === 6 || date === '2026-05-13' || date === '2026-05-21'
}

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
  onEvent(`${name}: ${payload}`)
}

const onViewChange = (event: CalendarSelectViewEvent): void => {
  lastViewEvent.value = `${event.viewMode} ${event.year}-${String(event.month).padStart(2, '0')}`
  recordEvent('viewChange', lastViewEvent.value)
}

const onSelect = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('select', JSON.stringify(value))
}

const onInput = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('input', JSON.stringify(value))
}

const onChange = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('change', JSON.stringify(value))
}

const onRangeHover = (_event: CalendarDayEvent, date: CalendarDateString | undefined): void => {
  rangeHovered.value = date
  recordEvent('hover', date ?? 'undefined')
}

const readExposeSnapshot = (): void => {
  const value = selectRef.value?.getValue()
  const currentViewDate = selectRef.value?.getViewDate()
  const currentViewMode = selectRef.value?.getViewMode()
  exposeSnapshot.value = `value=${JSON.stringify(value)} | viewDate=${currentViewDate} | viewMode=${currentViewMode}`
  recordEvent('expose.read', exposeSnapshot.value)
}

const triggerSetValue = (): void => {
  selectRef.value?.setValue('2026-05-22')
  recordEvent('expose.setValue', '2026-05-22')
}

const triggerSetViewDate = (): void => {
  selectRef.value?.setViewDate('2026-08-01')
  recordEvent('expose.setViewDate', '2026-08-01')
}

const triggerClear = (): void => {
  selectRef.value?.clear()
  recordEvent('expose.clear', 'cleared')
}

const clearLog = (): void => {
  eventLog.value = []
}
</script>

<template>
  <D1Page label="CalendarSelect">
    <D1Section label="Interactive Controls">
      <div class="demo-calendar-select__controls">
        <DemoFlex>
          <D1Button label="days" :secondary="viewMode !== 'days'" @click="viewMode = 'days'"/>
          <D1Button label="months" :secondary="viewMode !== 'months'" @click="viewMode = 'months'"/>
          <D1Button label="years" :secondary="viewMode !== 'years'" @click="viewMode = 'years'"/>
          <D1Button label="prevMonth()" outline @click="selectRef?.previousMonth()"/>
          <D1Button label="nextMonth()" outline @click="selectRef?.nextMonth()"/>
          <D1Button label="goToToday()" outline @click="selectRef?.goToToday()"/>
          <D1Button label="setValue(22)" outline @click="triggerSetValue"/>
          <D1Button label="setViewDate(Aug)" outline @click="triggerSetViewDate"/>
          <D1Button label="clear()" outline @click="triggerClear"/>
          <D1Button label="Read Expose" outline @click="readExposeSnapshot"/>
        </DemoFlex>

        <DemoFlex>
          <D1Button label="showToday" :secondary="!showToday" @click="showToday = !showToday"/>
          <D1Button label="showWeekdays" :secondary="!showWeekdays" @click="showWeekdays = !showWeekdays"/>
          <D1Button label="showOutsideDays" :secondary="!showOutsideDays" @click="showOutsideDays = !showOutsideDays"/>
          <D1Button label="fixedWeeks" :secondary="!fixedWeeks" @click="fixedWeeks = !fixedWeeks"/>
          <D1Button label="allowOutsideSelection" :secondary="!allowOutsideSelection" @click="allowOutsideSelection = !allowOutsideSelection"/>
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
          <D1Button label="Auto Week" size="sm" :secondary="firstDayOfWeek !== undefined" @click="firstDayOfWeek = undefined"/>
          <D1Button label="Mon (1)" size="sm" :secondary="firstDayOfWeek !== 1" @click="firstDayOfWeek = 1"/>
          <D1Button label="Sun (0)" size="sm" :secondary="firstDayOfWeek !== 0" @click="firstDayOfWeek = 0"/>
          <D1Button label="Sat (6)" size="sm" :secondary="firstDayOfWeek !== 6" @click="firstDayOfWeek = 6"/>
          <D1Button
            v-for="fmt in weekdayFormats"
            :key="fmt"
            :label="fmt"
            size="sm"
            :secondary="weekdayFormat !== fmt"
            @click="weekdayFormat = fmt"
          />
        </DemoFlex>

        <DemoFlex>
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

    <D1Section label="1. Single Date with Drill-Down (Controlled)">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Skeleton :active="isSkeleton">
          <div class="demo-calendar-select__panel">
          <D1CalendarSelect
            v-if="isMounted"
            ref="selectRef"
            v-model="selectedValue"
            v-model:view-mode="viewMode"
            v-model:view-date="viewDate"
            today="2026-05-14"
            :min-year="2020"
            :max-year="2030"
            :locale="locale"
            :first-day-of-week="firstDayOfWeek"
            :weekday-format="weekdayFormat"
            :palette="palette"
            :show-today="showToday"
            :show-weekdays="showWeekdays"
            :show-outside-days="showOutsideDays"
            :fixed-weeks="fixedWeeks"
            :allow-outside-selection="allowOutsideSelection"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :is-skeleton="isSkeleton"
            @select="onSelect"
            @input="onInput"
            @change="onChange"
            @view-change="onViewChange"
          />
          </div>
        </D1Skeleton>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Value" :value="JSON.stringify(selectedValue)"/>
        <DemoValue label="View Mode" :value="viewMode"/>
        <DemoValue label="View Date" :value="viewDate"/>
        <DemoValue label="Last viewChange" :value="lastViewEvent"/>
        <DemoValue label="Expose" :value="exposeSnapshot"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. All View Modes Side-by-Side (days / months / years)">
      <div class="demo-calendar-select__grid-3">
        <DemoBox>
          <div class="demo-calendar-select__caption">defaultViewMode="days"</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              default-view-mode="days"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">defaultViewMode="months"</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              default-view-mode="months"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">defaultViewMode="years" (2018–2034)</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              default-view-mode="years"
              :min-year="2018"
              :max-year="2034"
              locale="en-GB"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="3. Range Mode, Bounds & Blocked Dates">
      <div class="demo-calendar-select__grid-2">
        <DemoBox>
          <div class="demo-calendar-select__caption">Range + min/max (2026-05-01 .. 2026-06-30, ru-RU)</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              v-model="rangeValue"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              min="2026-05-01"
              max="2026-06-30"
              locale="ru-RU"
              @hover="onRangeHover"
            />
          </div>
          <DemoFlex class="demo-calendar-select__meta">
            <DemoValue label="Range" :value="JSON.stringify(rangeValue)"/>
            <DemoValue label="Hover" :value="rangeHovered ?? 'none'"/>
            <D1Button label="Clear Range" size="xs" outline @click="rangeValue = undefined"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">disabledDates predicate (weekends + 13, 21) + fixedWeeks + minYear/maxYear</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              v-model="boundedValue"
              view-date="2026-05-01"
              today="2026-05-14"
              min="2026-05-04"
              max="2026-05-29"
              :min-year="2024"
              :max-year="2028"
              :disabled-dates="isWeekendOrBlocked"
              fixed-weeks
              locale="en-GB"
            />
          </div>
          <DemoFlex class="demo-calendar-select__meta">
            <DemoValue label="Bounded Value" :value="JSON.stringify(boundedValue)"/>
          </DemoFlex>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="4. States & Display Options">
      <div class="demo-calendar-select__grid-3">
        <DemoBox>
          <div class="demo-calendar-select__caption">Hidden outside days + fixedWeeks (Uncontrolled)</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              view-date="2026-05-01"
              today="2026-05-14"
              :show-outside-days="false"
              fixed-weeks
              locale="en-US"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">Disabled + Readonly</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              disabled
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <DemoFlex>
            <div class="demo-calendar-select__caption">Skeleton (D1Skeleton :active)</div>
            <D1Button :label="isCardSkeleton ? 'Disable' : 'Enable'" size="xs" outline @click="isCardSkeleton = !isCardSkeleton"/>
          </DemoFlex>
          <div class="demo-calendar-select__panel">
            <D1Skeleton :active="isCardSkeleton">
              <D1CalendarSelect
                value="2026-05-14"
                view-date="2026-05-01"
                today="2026-05-14"
                is-skeleton
                locale="en-GB"
              />
            </D1Skeleton>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="5. Palettes & Custom Icons">
      <div class="demo-calendar-select__grid-3">
        <DemoBox>
          <div class="demo-calendar-select__caption">palette="emerald"</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              :value="['2026-05-06', '2026-05-14']"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              palette="emerald"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">palette="rose"</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              :value="['2026-05-12', '2026-05-20']"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              palette="rose"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">palette="violet" + custom icons</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              palette="violet"
              icon-previous="arrow_back"
              icon-next="arrow_forward"
              icon-chevron="expand_more"
              locale="en-GB"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="6. Custom Slots (#header, #weekday, #day, #dayExtra)">
      <div class="demo-calendar-select__grid-2">
        <DemoBox>
          <div class="demo-calendar-select__caption">Custom #header slot + #dayExtra event dots</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              ref="slotsRef"
              v-model="slotsValue"
              v-model:view-mode="slotsViewMode"
              v-model:view-date="slotsViewDate"
              today="2026-05-14"
              locale="en-GB"
            >
              <template #header="{ year, month, viewMode: mode }">
                <div class="demo-calendar-select__custom-header">
                  <D1Button
                    size="xs"
                    text
                    inverse
                    icon="chevron_left"
                    icon-dir
                    @click="slotsRef?.previousMonth()"
                  />
                  <D1Button
                    size="xs"
                    secondary
                    :label="`${year}-${String(month).padStart(2, '0')} (${mode})`"
                    @click="slotsViewMode = mode === 'days' ? 'years' : 'days'"
                  />
                  <D1Button
                    size="xs"
                    text
                    inverse
                    icon="chevron_right"
                    icon-dir
                    @click="slotsRef?.nextMonth()"
                  />
                </div>
              </template>
              <template #dayExtra="{ item }">
                <span v-if="eventDates.has(item.value)" class="demo-calendar-select__dot"/>
              </template>
            </D1CalendarSelect>
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">Custom #weekday & #day slots</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              weekday-format="short"
              locale="en-GB"
            >
              <template #weekday="{ item }">
                <strong class="demo-calendar-select__weekday">{{ item.label }}</strong>
              </template>
              <template #day="{ item }">
                <span :class="{ 'demo-calendar-select__weekend': item.dayOfWeek === 0 || item.dayOfWeek === 6 }">
                  {{ item.label }}
                </span>
              </template>
            </D1CalendarSelect>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="7. RTL (ar-SA) & Narrow Container (260px)">
      <div class="demo-calendar-select__grid-2">
        <DemoBox dir="rtl">
          <div class="demo-calendar-select__caption">Arabic RTL (ar-SA, firstDayOfWeek=6, range)</div>
          <div class="demo-calendar-select__panel">
            <D1CalendarSelect
              v-model="rtlValue"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              locale="ar-SA"
              :first-day-of-week="6"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar-select__caption">Narrow container (max-width: 260px)</div>
          <div class="demo-calendar-select__narrow">
            <D1CalendarSelect
              v-model="narrowValue"
              view-date="2026-05-01"
              today="2026-05-14"
              locale="vi-VN"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-calendar-select__hint">No events yet. Switch view modes or pick a date.</div>
        <div v-else class="demo-calendar-select__log">
          <div v-for="entry in eventLog" :key="entry.index">#{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}</div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-calendar-select {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__panel {
    max-width: 320px;
    width: 100%;
  }

  &__narrow {
    max-width: 260px;
    width: 100%;
  }

  &__caption {
    font-size: var(--d1-sys-font-size-xs);
    font-weight: var(--d1-sys-font-weight-medium);
    margin-bottom: var(--d1-sys-spacing-sm);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__meta {
    margin-top: var(--d1-sys-spacing-sm);
  }

  &__custom-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: var(--d1-sys-spacing-xs);
  }

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: var(--d1-sys-rounded-full);
    @include ui.paletteBackground(var(--d1-sys-palette-primary));
    transform: translateY(11px);
  }

  &__weekday {
    font-size: var(--d1-sys-font-size-xs);
    text-transform: uppercase;
  }

  &__weekend {
    @include ui.color(var(--d1-sys-palette-error), var(--d1-sys-opacity-surface-high));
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
