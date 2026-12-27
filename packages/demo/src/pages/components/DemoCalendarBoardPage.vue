<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardExpose,
  CalendarBoardMoreClickPayload,
  CalendarBoardNavigatePayload,
  CalendarBoardSlotClickPayload,
  CalendarBoardView
} from '@dxtmisha/constructor/CalendarBoard'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const boardRef = ref<CalendarBoardExpose>()
const activeView = ref<CalendarBoardView>('month')
const viewDate = ref<string>('2026-12-27')
const locale = ref<string>('ru-RU')
const palette = ref<'red' | 'blue' | 'purple' | 'emerald' | 'amber' | undefined>(undefined)
const darkPreview = ref<boolean>(false)
const showToday = ref<boolean>(true)
const showDay = ref<boolean>(true)
const showWeek = ref<boolean>(true)
const showMonth = ref<boolean>(true)
const showYear = ref<boolean>(true)
const standaloneViewsValue = ref<CalendarBoardView>('week')
const showOutsideDays = ref<boolean>(true)
const highlightWeekends = ref<boolean>(true)
const bordered = ref<boolean>(true)
const disabled = ref<boolean>(false)
const readonly = ref<boolean>(false)
const maxVisibleEvents = ref<number>(3)
const eventLog = ref<EventLogEntry[]>([])
const customCounter = ref<number>(1)

watch(darkPreview, (enabled) => {
  if (isDomRuntime()) {
    document.documentElement.classList.toggle('d1-dark', enabled)
  }
})

onUnmounted(() => {
  if (isDomRuntime()) {
    document.documentElement.classList.remove('d1-dark')
  }
})

const locales = ['ru-RU', 'en-GB', 'en-US', 'vi-VN', 'ar-SA'] as const
const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Red (Apple)', value: 'red' as const },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Purple', value: 'purple' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Amber', value: 'amber' as const }
]

const events = ref<CalendarBoardEventInput[]>([
  // Featured holiday markers matching the reference screenshot
  {
    id: 'christmas',
    title: 'Lễ Giáng Sinh',
    start: '2026-12-25',
    allDay: true,
    icon: 'star',
    palette: 'purple'
  },
  {
    id: 'new-year',
    title: 'Tết Dương lịch',
    start: '2027-01-01',
    allDay: true,
    icon: 'star',
    palette: 'purple'
  },
  // Multi-day spanning events (including across week boundary Fri 18 -> Tue 22)
  {
    id: 'conference',
    title: 'Frontend Summit',
    start: '2026-12-08',
    end: '2026-12-10',
    allDay: true,
    icon: 'event',
    palette: 'emerald'
  },
  {
    id: 'design-sprint',
    title: 'Q4 Design Sprint',
    start: '2026-12-14',
    end: '2026-12-16',
    allDay: true,
    palette: 'blue'
  },
  {
    id: 'winter-trip',
    title: 'Winter Offsite Retreat',
    start: '2026-12-18',
    end: '2026-12-22',
    allDay: true,
    icon: 'flight',
    palette: 'amber'
  },
  // Dense day (Dec 25) to showcase "+N more" overflow popover in Month view
  {
    id: 'dec25-standup',
    title: 'Holiday Check-in',
    start: '2026-12-25T09:00',
    end: '2026-12-25T09:45',
    palette: 'blue'
  },
  {
    id: 'dec25-brunch',
    title: 'Family Brunch',
    start: '2026-12-25T11:00',
    end: '2026-12-25T13:00',
    palette: 'rose'
  },
  {
    id: 'dec25-gifts',
    title: 'Gift Exchange',
    start: '2026-12-25T15:00',
    end: '2026-12-25T16:30',
    palette: 'emerald'
  },
  {
    id: 'dec25-dinner',
    title: 'Christmas Gala Dinner',
    start: '2026-12-25T19:00',
    end: '2026-12-25T22:00',
    palette: 'purple'
  },
  // Timed & overlapping events across the active week (Dec 21 - Dec 27) for Week/Day timeline views
  {
    id: 'mon-planning',
    title: 'Weekly Planning',
    start: '2026-12-21T09:30',
    end: '2026-12-21T11:00',
    palette: 'blue'
  },
  {
    id: 'tue-review',
    title: 'UI Architecture Review',
    start: '2026-12-22T14:00',
    end: '2026-12-22T15:30',
    palette: 'emerald'
  },
  {
    id: 'wed-sync-a',
    title: 'Core Team Sync',
    start: '2026-12-23T10:00',
    end: '2026-12-23T11:30',
    palette: 'blue'
  },
  {
    id: 'wed-sync-b',
    title: '1:1 Design Critique',
    start: '2026-12-23T10:30',
    end: '2026-12-23T11:30',
    palette: 'rose'
  },
  {
    id: 'thu-release',
    title: 'v2.5 Release Window',
    start: '2026-12-24T13:00',
    end: '2026-12-24T15:00',
    palette: 'amber'
  },
  {
    id: 'sun-today-a',
    title: 'Year-End Retrospective',
    start: '2026-12-27T10:00',
    end: '2026-12-27T11:30',
    palette: 'blue'
  },
  {
    id: 'sun-today-b',
    title: 'Coffee with Alex',
    start: '2026-12-27T10:30',
    end: '2026-12-27T11:15',
    palette: 'emerald'
  },
  {
    id: 'sun-today-c',
    title: 'Roadmap Draft',
    start: '2026-12-27T14:00',
    end: '2026-12-27T16:00',
    palette: 'purple'
  },
  // Extra events throughout 2026 for Year overview indicator dots
  { id: 'y-jan', title: 'Kickoff 2026', start: '2026-01-12', allDay: true, palette: 'blue' },
  { id: 'y-feb', title: 'Tết Nguyên Đán', start: '2026-02-17', end: '2026-02-20', allDay: true, palette: 'red' },
  { id: 'y-mar', title: 'Q1 Demo Day', start: '2026-03-26', allDay: true, palette: 'emerald' },
  { id: 'y-may', title: 'Product Launch', start: '2026-05-14', allDay: true, palette: 'purple' },
  { id: 'y-jul', title: 'Summer Hackathon', start: '2026-07-09', end: '2026-07-11', allDay: true, palette: 'amber' },
  { id: 'y-sep', title: 'Design System Conf', start: '2026-09-22', allDay: true, palette: 'rose' },
  { id: 'y-nov', title: 'Annual Planning', start: '2026-11-18', allDay: true, palette: 'blue' }
])

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 14)
  ]
}

const onNavigate = (payload: CalendarBoardNavigatePayload): void => {
  recordEvent('navigate', `${payload.view} → ${payload.viewDate}`)
}

const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
  recordEvent('eventClick', `${payload.event.title} (${payload.normalized.startDate})`)
}

const onDayClick = (payload: CalendarBoardDayClickPayload): void => {
  recordEvent('dayClick', `${payload.date} (${payload.events.length} events)`)
}

const onSlotClick = (payload: CalendarBoardSlotClickPayload): void => {
  recordEvent('slotClick', `${payload.date} ${payload.time}`)
}

const onMoreClick = (payload: CalendarBoardMoreClickPayload): void => {
  recordEvent('moreClick', `${payload.date} (${payload.events.length} total)`)
}

const addQuickEvent = (): void => {
  const index = customCounter.value++
  const targetDate = viewDate.value
  const palettesCycle = ['blue', 'emerald', 'purple', 'rose', 'amber'] as const
  const nextPalette = palettesCycle[index % palettesCycle.length]

  events.value = [
    ...events.value,
    {
      id: `custom-${index}`,
      title: `New Marker #${index}`,
      start: `${targetDate}T${String(9 + (index % 8)).padStart(2, '0')}:00`,
      end: `${targetDate}T${String(10 + (index % 8)).padStart(2, '0')}:00`,
      palette: nextPalette
    }
  ]
  recordEvent('addEvent', `New Marker #${index} on ${targetDate}`)
}
</script>

<template>
  <D1Page label="CalendarBoard">
    <D1Section label="1. Full-Page Event Calendar (D1CalendarBoard)">
      <DemoBox>
        <DemoFlex class="demo-cb-controls">
          <D1Button
            v-for="item in locales"
            :key="item"
            :label="item"
            :primary="locale === item"
            :secondary="locale !== item"
            size="xs"
            @click="locale = item"
          />
          <D1Button
            v-for="item in palettes"
            :key="item.label"
            :label="item.label"
            :primary="palette === item.value"
            :outline="palette !== item.value"
            size="xs"
            @click="palette = item.value"
          />
          <D1Switch v-model="darkPreview" label="Dark theme"/>
          <D1Switch v-model="showDay" label="Day"/>
          <D1Switch v-model="showWeek" label="Week"/>
          <D1Switch v-model="showMonth" label="Month"/>
          <D1Switch v-model="showYear" label="Year"/>
          <D1Switch v-model="showToday" label="showToday"/>
          <D1Switch v-model="showOutsideDays" label="showOutsideDays"/>
          <D1Switch v-model="highlightWeekends" label="highlightWeekends"/>
          <D1Switch v-model="bordered" label="bordered"/>
          <D1Switch v-model="disabled" label="disabled"/>
          <D1Switch v-model="readonly" label="readonly"/>
        </DemoFlex>

        <DemoFlex class="demo-cb-controls">
          <D1Button label="maxVisible: 2" :primary="maxVisibleEvents === 2" :secondary="maxVisibleEvents !== 2" size="xs" @click="maxVisibleEvents = 2"/>
          <D1Button label="maxVisible: 3" :primary="maxVisibleEvents === 3" :secondary="maxVisibleEvents !== 3" size="xs" @click="maxVisibleEvents = 3"/>
          <D1Button label="maxVisible: 5" :primary="maxVisibleEvents === 5" :secondary="maxVisibleEvents !== 5" size="xs" @click="maxVisibleEvents = 5"/>
          <D1Button label="Expose: prev()" outline size="xs" @click="boardRef?.previous()"/>
          <D1Button label="Expose: goToday()" outline size="xs" @click="boardRef?.goToday()"/>
          <D1Button label="Expose: next()" outline size="xs" @click="boardRef?.next()"/>
          <D1Button label="Jump Jan 2027" outline size="xs" @click="boardRef?.setViewDate('2027-01-01')"/>
        </DemoFlex>

        <div
          class="demo-cb-stage"
          :class="{ 'd1-dark': darkPreview }"
          :dir="locale === 'ar-SA' ? 'rtl' : 'ltr'"
        >
          <D1CalendarBoard
            ref="boardRef"
            v-model:view="activeView"
            v-model:view-date="viewDate"
            class="demo-cb-board"
            :events="events"
            :locale="locale"
            :palette="palette"
            today="2026-12-27"
            :show-day="showDay"
            :show-week="showWeek"
            :show-month="showMonth"
            :show-year="showYear"
            :show-today="showToday"
            :show-outside-days="showOutsideDays"
            :highlight-weekends="highlightWeekends"
            :bordered="bordered"
            :disabled="disabled"
            :readonly="readonly"
            :max-visible-events="maxVisibleEvents"
            :start-hour="8"
            :end-hour="21"
            @navigate="onNavigate"
            @event-click="onEventClick"
            @day-click="onDayClick"
            @slot-click="onSlotClick"
            @more-click="onMoreClick"
          >
            <template #toolbarEnd>
              <D1Button
                icon="add"
                label="Add event"
                adaptive="fullSm"
                size="sm"
                @click="addQuickEvent"
              />
            </template>
          </D1CalendarBoard>
        </div>

        <DemoFlex class="demo-cb-status">
          <DemoValue label="Active View" :value="activeView"/>
          <DemoValue label="View Date" :value="viewDate"/>
          <DemoValue label="Total Events" :value="events.length"/>
          <DemoValue label="Last Event" :value="eventLog[0] ? `${eventLog[0].name}: ${eventLog[0].payload}` : 'none'"/>
        </DemoFlex>
      </DemoBox>
    </D1Section>

    <D1Section label="2. Atomic Constructors: D1CalendarBoardViews & D1CalendarEvent">
      <DemoBox>
        <DemoFlex class="demo-cb-controls">
          <D1CalendarBoardViews v-model="standaloneViewsValue"/>
          <D1CalendarBoardViews v-model="standaloneViewsValue" :show-day="false" :show-year="false"/>
          <D1CalendarBoardViews v-model="standaloneViewsValue" :views="['day', 'month']"/>
          <DemoValue label="Selected View" :value="standaloneViewsValue"/>
        </DemoFlex>
        <div class="demo-cb-events-grid">
          <D1CalendarEvent label="Timed Event with Dot" time="09:30" palette="blue"/>
          <D1CalendarEvent label="Lễ Giáng Sinh" icon="star" all-day palette="purple"/>
          <D1CalendarEvent label="Multi-day Start" all-day continued-end palette="emerald"/>
          <D1CalendarEvent label="Multi-day Middle" all-day continued-start continued-end palette="emerald"/>
          <D1CalendarEvent label="Multi-day End" all-day continued-start palette="emerald"/>
          <D1CalendarEvent label="Selected Marker" time="14:00" selected palette="rose"/>
          <D1CalendarEvent label="Compact Pill" time="16:00" compact palette="amber"/>
          <D1CalendarEvent label="Disabled Event" time="18:00" disabled palette="red"/>
          <div class="demo-cb-card-sample">
            <D1CalendarEvent label="Architecture Review" time="10:00 – 11:30" card palette="blue"/>
          </div>
          <div class="demo-cb-card-sample">
            <D1CalendarEvent label="Release Readiness" time="13:00 – 14:30" card palette="purple"/>
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="3. Standalone Atomic Constructors: Timeline (Day) & Year">
      <DemoBox>
        <div class="demo-cb-split">
          <div class="demo-cb-split-pane">
            <D1CalendarBoardTimeline
              class="demo-cb-timeline-sample"
              view-date="2026-12-27"
              today="2026-12-27"
              :days="1"
              :start-hour="9"
              :end-hour="18"
              :events="events"
              locale="en-GB"
              @event-click="onEventClick"
              @slot-click="onSlotClick"
            />
          </div>
          <div class="demo-cb-split-pane">
            <D1CalendarBoardYear
              view-date="2026-12-01"
              today="2026-12-27"
              :events="events"
              locale="en-GB"
              @day-click="onDayClick"
            />
          </div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use "@dxtmisha/d1/ui-properties" as ui;

.demo-cb-controls {
  margin-bottom: var(--d1-sys-spacing-sm);
}

.demo-cb-stage {
  padding: var(--d1-sys-spacing-sm);
  border-radius: var(--d1-sys-rounded-xl);
  @include ui.backgroundColor(#{var(--d1-sys-palette-surface)});
}

.demo-cb-board {
  min-height: 680px;
}

.demo-cb-status {
  margin-top: var(--d1-sys-spacing-sm);
}

.demo-cb-events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--d1-sys-spacing-sm);
  align-items: start;
}

.demo-cb-card-sample {
  height: 76px;
}

.demo-cb-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--d1-sys-spacing-md);
  align-items: start;

  @include ui.mediaMinWidth('lg') {
    grid-template-columns: minmax(280px, 1fr) minmax(320px, 2fr);
  }
}

.demo-cb-split-pane {
  min-width: 0;
  border-style: solid;
  border-width: var(--d1-sys-spacing-outline);
  @include ui.borderColor(#{var(--d1-sys-palette-outline)}, #{var(--d1-sys-opacity-border)});
  border-radius: var(--d1-sys-rounded-lg);
  overflow: hidden;
}

.demo-cb-timeline-sample {
  height: 520px;
}
</style>
