<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardSlotClickPayload
} from '@dxtmisha/constructor/CalendarBoardTimeline'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const days = ref(3)
const startHour = ref(8)
const endHour = ref(18)
const isBordered = ref(true)
const showNowIndicator = ref(true)
const highlightWeekends = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastInteraction = ref('none')

const events: readonly CalendarBoardEventInput[] = [
  { id: 'tl-1', title: 'Winter Offsite', start: '2026-12-27', end: '2026-12-28', allDay: true, palette: 'orange', icon: 'flight' },
  { id: 'tl-2', title: 'Architecture Sync', description: 'Room 4B · Core Team', start: '2026-12-27T09:00', end: '2026-12-27T10:30', palette: 'blue' },
  { id: 'tl-3', title: 'Design Critique', description: 'Figma Prototype', start: '2026-12-27T09:30', end: '2026-12-27T11:00', palette: 'rose' },
  { id: 'tl-4', title: 'Release Readiness', description: 'QA Checklist', start: '2026-12-28T11:00', end: '2026-12-28T12:30', palette: 'emerald' },
  { id: 'tl-5', title: 'Roadmap Planning', description: 'Q1 Milestones', start: '2026-12-29T14:00', end: '2026-12-29T16:00', palette: 'violet' }
]

const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
  lastInteraction.value = `eventClick: ${payload.event.title}`
  onEvent(lastInteraction.value)
}

const onDayClick = (payload: CalendarBoardDayClickPayload): void => {
  lastInteraction.value = `dayClick: ${payload.date}`
  onEvent(lastInteraction.value)
}

const onSlotClick = (payload: CalendarBoardSlotClickPayload): void => {
  lastInteraction.value = `slotClick: ${payload.date} @ ${String(payload.hour).padStart(2, '0')}:00`
  onEvent(lastInteraction.value)
}
</script>

<template>
  <D1Page label="CalendarBoardTimeline">
    <D1Section label="Controls">
      <div class="demo-cb-timeline__controls">
        <DemoFlex>
          <D1Button label="1 Day" :secondary="days !== 1" @click="days = 1"/>
          <D1Button label="3 Days" :secondary="days !== 3" @click="days = 3"/>
          <D1Button label="5 Days" :secondary="days !== 5" @click="days = 5"/>
          <D1Button label="7 Days" :secondary="days !== 7" @click="days = 7"/>
          <D1Button label="08:00–18:00" :secondary="startHour !== 8 || endHour !== 18" @click="startHour = 8; endHour = 18"/>
          <D1Button label="00:00–24:00" :secondary="startHour !== 0 || endHour !== 24" @click="startHour = 0; endHour = 24"/>
          <D1Button label="Bordered" :secondary="!isBordered" @click="isBordered = !isBordered"/>
          <D1Button label="Now Line" :secondary="!showNowIndicator" @click="showNowIndicator = !showNowIndicator"/>
          <D1Button label="Weekends" :secondary="!highlightWeekends" @click="highlightWeekends = !highlightWeekends"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Last Event" :value="lastInteraction"/>
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'" class="demo-cb-timeline__board">
        <DemoBox>
          <D1CalendarBoardTimeline
            view-date="2026-12-27"
            today="2026-12-27"
            :days="days"
            :start-hour="startHour"
            :end-hour="endHour"
            :bordered="isBordered"
            :show-now-indicator="showNowIndicator"
            :highlight-weekends="highlightWeekends"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :events="events"
            @event-click="onEventClick"
            @day-click="onDayClick"
            @slot-click="onSlotClick"
          />
        </DemoBox>
      </div>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
.demo-cb-timeline {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__board {
    height: 540px;
  }
}
</style>
