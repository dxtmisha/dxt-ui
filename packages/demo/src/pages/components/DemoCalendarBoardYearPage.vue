<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarBoardDayClickPayload,
  CalendarBoardEventInput,
  CalendarBoardYearMonthClickPayload
} from '@dxtmisha/constructor/CalendarBoardYear'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()

const maxDots = ref(3)
const showToday = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const lastInteraction = ref('none')

const events: readonly CalendarBoardEventInput[] = [
  { id: 'yr-1', label: 'Q1 Kickoff', start: '2026-01-12', allDay: true },
  { id: 'yr-2', label: 'Design Offsite', start: '2026-02-17', end: '2026-02-20', allDay: true },
  { id: 'yr-3', label: 'Spring Release', start: '2026-03-26', allDay: true },
  { id: 'yr-4', label: 'Mid-Year Review', start: '2026-05-14', allDay: true },
  { id: 'yr-5', label: 'Holiday 1', start: '2026-12-25', allDay: true },
  { id: 'yr-6', label: 'Holiday 2', start: '2026-12-25T09:00' },
  { id: 'yr-7', label: 'Holiday 3', start: '2026-12-25T15:00' },
  { id: 'yr-8', label: 'Year-End 1', start: '2026-12-27T10:00' },
  { id: 'yr-9', label: 'Year-End 2', start: '2026-12-27T14:00' }
]

const onMonthClick = (payload: CalendarBoardYearMonthClickPayload): void => {
  lastInteraction.value = `monthClick: ${payload.viewDate}`
  onEvent(lastInteraction.value)
}

const onDayClick = (payload: CalendarBoardDayClickPayload): void => {
  lastInteraction.value = `dayClick: ${payload.date} (${payload.events.length} events)`
  onEvent(lastInteraction.value)
}
</script>

<template>
  <D1Page label="CalendarBoardYear">
    <D1Section label="Annual 12-Month Overview">
      <div class="demo-cb-year__controls">
        <DemoFlex>
          <D1Button label="maxDots: 1" :secondary="maxDots !== 1" @click="maxDots = 1"/>
          <D1Button label="maxDots: 2" :secondary="maxDots !== 2" @click="maxDots = 2"/>
          <D1Button label="maxDots: 3" :secondary="maxDots !== 3" @click="maxDots = 3"/>
          <D1Button label="showToday" :secondary="!showToday" @click="showToday = !showToday"/>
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
          <D1CalendarBoardYear
            view-date="2026-12-27"
            today="2026-12-27"
            :max-dots="maxDots"
            :show-today="showToday"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :events="events"
            @month-click="onMonthClick"
            @day-click="onDayClick"
          />
        </DemoBox>
      </div>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
.demo-cb-year {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }
}
</style>
