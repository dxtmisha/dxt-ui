<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventClickPayload,
  CalendarBoardEventInput,
  CalendarBoardMoreClickPayload
} from '@dxtmisha/constructor/CalendarBoardMonth'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const maxVisibleEvents = ref(3)
const fixedWeeks = ref(false)
const showOutsideDays = ref(true)
const highlightWeekends = ref(true)
const isBordered = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastInteraction = ref('none')

const events: readonly CalendarBoardEventInput[] = [
  { id: 'mo-1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true, palette: 'emerald', icon: 'event' },
  { id: 'mo-2', title: 'Q4 Design Sprint', start: '2026-12-14', end: '2026-12-16', allDay: true, palette: 'blue' },
  { id: 'mo-3', title: 'Winter Offsite Retreat', start: '2026-12-18', end: '2026-12-22', allDay: true, palette: 'orange', icon: 'flight' },
  { id: 'mo-4', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00', palette: 'blue' },
  { id: 'mo-5', title: 'Lễ Giáng Sinh', start: '2026-12-25', allDay: true, palette: 'purple', icon: 'star' },
  { id: 'mo-6', title: 'Holiday Check-in', start: '2026-12-25T09:00', end: '2026-12-25T09:45', palette: 'blue' },
  { id: 'mo-7', title: 'Family Brunch', start: '2026-12-25T11:00', end: '2026-12-25T13:00', palette: 'rose' },
  { id: 'mo-8', title: 'Gift Exchange', start: '2026-12-25T15:00', end: '2026-12-25T16:30', palette: 'emerald' },
  { id: 'mo-9', title: 'Evening Concert', start: '2026-12-25T19:00', end: '2026-12-25T21:00', palette: 'violet' },
  { id: 'mo-10', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30', palette: 'blue' }
]

const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
  lastInteraction.value = `eventClick: ${payload.event.title}`
  onEvent(lastInteraction.value)
}

const onDayClick = (payload: CalendarBoardDayClickPayload): void => {
  lastInteraction.value = `dayClick: ${payload.date} (${payload.events.length} events)`
  onEvent(lastInteraction.value)
}

const onMoreClick = (payload: CalendarBoardMoreClickPayload): void => {
  lastInteraction.value = `moreClick: ${payload.date} (${payload.events.length})`
  onEvent(lastInteraction.value)
}
</script>

<template>
  <D1Page label="CalendarBoardMonth">
    <D1Section label="Monthly Event Grid">
      <div class="demo-cb-month__controls">
        <DemoFlex>
          <D1Button label="maxVisible: 2" :secondary="maxVisibleEvents !== 2" @click="maxVisibleEvents = 2"/>
          <D1Button label="maxVisible: 3" :secondary="maxVisibleEvents !== 3" @click="maxVisibleEvents = 3"/>
          <D1Button label="maxVisible: 5" :secondary="maxVisibleEvents !== 5" @click="maxVisibleEvents = 5"/>
          <D1Button label="fixedWeeks" :secondary="!fixedWeeks" @click="fixedWeeks = !fixedWeeks"/>
          <D1Button label="showOutsideDays" :secondary="!showOutsideDays" @click="showOutsideDays = !showOutsideDays"/>
          <D1Button label="Weekends" :secondary="!highlightWeekends" @click="highlightWeekends = !highlightWeekends"/>
          <D1Button label="Bordered" :secondary="!isBordered" @click="isBordered = !isBordered"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Last Event" :value="lastInteraction"/>
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'">
        <DemoBox>
          <D1CalendarBoardMonth
            view-date="2026-12-27"
            today="2026-12-27"
            :max-visible-events="maxVisibleEvents"
            :fixed-weeks="fixedWeeks"
            :show-outside-days="showOutsideDays"
            :highlight-weekends="highlightWeekends"
            :bordered="isBordered"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :events="events"
            @event-click="onEventClick"
            @day-click="onDayClick"
            @more-click="onMoreClick"
          />
        </DemoBox>
      </div>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
.demo-cb-month {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }
}
</style>
