<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardSlotClickPayload
} from '@dxtmisha/constructor/CalendarBoardDay'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const viewDate = ref('2026-12-27')
const startHour = ref(8)
const endHour = ref(18)
const isBordered = ref(true)
const showNowIndicator = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastInteraction = ref('none')

const events: readonly CalendarBoardEventInput[] = [
  { id: 'day-1', title: 'Company Holiday', start: '2026-12-27', allDay: true, palette: 'purple', icon: 'star' },
  { id: 'day-2', title: 'Year-End Review', description: 'Main Hall · All Hands', start: '2026-12-27T10:00', end: '2026-12-27T11:30', palette: 'blue' },
  { id: 'day-3', title: 'Coffee with Design', description: 'Lounge 2F', start: '2026-12-27T10:30', end: '2026-12-27T11:15', palette: 'emerald' },
  { id: 'day-4', title: 'Roadmap Draft', description: 'Q1 Engineering Goals', start: '2026-12-27T14:00', end: '2026-12-27T16:00', palette: 'violet' },
  { id: 'day-5', title: 'Next Day Kickoff', description: 'Zoom Link', start: '2026-12-28T09:30', end: '2026-12-28T10:30', palette: 'teal' }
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
  <D1Page label="CalendarBoardDay">
    <D1Section label="Single-Day Schedule">
      <div class="demo-cb-day__controls">
        <DemoFlex>
          <D1Button label="2026-12-27 (Today)" :secondary="viewDate !== '2026-12-27'" @click="viewDate = '2026-12-27'"/>
          <D1Button label="2026-12-28" :secondary="viewDate !== '2026-12-28'" @click="viewDate = '2026-12-28'"/>
          <D1Button label="Bordered" :secondary="!isBordered" @click="isBordered = !isBordered"/>
          <D1Button label="Now Line" :secondary="!showNowIndicator" @click="showNowIndicator = !showNowIndicator"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="View Date" :value="viewDate"/>
          <DemoValue label="Last Event" :value="lastInteraction"/>
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'" class="demo-cb-day__board">
        <DemoBox>
          <D1CalendarBoardDay
            :view-date="viewDate"
            today="2026-12-27"
            :start-hour="startHour"
            :end-hour="endHour"
            :bordered="isBordered"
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
.demo-cb-day {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__board {
    height: 520px;
  }
}
</style>
