<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardSlotClickPayload
} from '@dxtmisha/constructor/CalendarBoardWeek'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const firstDayOfWeek = ref<0 | 1>(1)
const isBordered = ref(true)
const highlightWeekends = ref(true)
const showNowIndicator = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastInteraction = ref('none')

const events: readonly CalendarBoardEventInput[] = [
  { id: 'wk-1', title: 'Winter Offsite Retreat', start: '2026-12-21', end: '2026-12-22', allDay: true, palette: 'orange', icon: 'flight' },
  { id: 'wk-2', title: 'Lễ Giáng Sinh', start: '2026-12-25', allDay: true, palette: 'purple', icon: 'star' },
  { id: 'wk-3', title: 'Weekly Planning', description: 'Room 3A', start: '2026-12-21T09:30', end: '2026-12-21T11:00', palette: 'blue' },
  { id: 'wk-4', title: 'UI Architecture Review', description: 'Design System', start: '2026-12-22T14:00', end: '2026-12-22T15:30', palette: 'emerald' },
  { id: 'wk-5', title: 'Core Team Sync', start: '2026-12-23T10:00', end: '2026-12-23T11:00', palette: 'blue' },
  { id: 'wk-6', title: '1:1 Design Review', start: '2026-12-23T10:30', end: '2026-12-23T11:15', palette: 'rose' },
  { id: 'wk-7', title: 'v2.5 Release Window', description: 'Prod Deploy', start: '2026-12-24T13:00', end: '2026-12-24T15:00', palette: 'orange' },
  { id: 'wk-8', title: 'Family Brunch', start: '2026-12-25T11:00', end: '2026-12-25T13:00', palette: 'rose' },
  { id: 'wk-9', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30', palette: 'blue' },
  { id: 'wk-10', title: 'Coffee Sync', start: '2026-12-27T10:30', end: '2026-12-27T11:15', palette: 'emerald' }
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
  <D1Page label="CalendarBoardWeek">
    <D1Section label="Weekly Schedule">
      <div class="demo-cb-week__controls">
        <DemoFlex>
          <D1Button label="Start Monday" :secondary="firstDayOfWeek !== 1" @click="firstDayOfWeek = 1"/>
          <D1Button label="Start Sunday" :secondary="firstDayOfWeek !== 0" @click="firstDayOfWeek = 0"/>
          <D1Button label="Bordered" :secondary="!isBordered" @click="isBordered = !isBordered"/>
          <D1Button label="Weekends" :secondary="!highlightWeekends" @click="highlightWeekends = !highlightWeekends"/>
          <D1Button label="Now Line" :secondary="!showNowIndicator" @click="showNowIndicator = !showNowIndicator"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Last Event" :value="lastInteraction"/>
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'" class="demo-cb-week__board">
        <DemoBox>
          <D1CalendarBoardWeek
            view-date="2026-12-27"
            today="2026-12-27"
            :first-day-of-week="firstDayOfWeek"
            :start-hour="8"
            :end-hour="18"
            :bordered="isBordered"
            :highlight-weekends="highlightWeekends"
            :show-now-indicator="showNowIndicator"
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
.demo-cb-week {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__board {
    height: 560px;
  }
}
</style>
