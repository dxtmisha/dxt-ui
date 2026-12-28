<script setup lang="ts">
import { ref } from 'vue'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type DemoPalette = 'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | 'teal' | 'orange' | 'red' | 'purple' | undefined
type DemoTag = 'button' | 'div' | 'a'

interface EventLogEntry {
  index: number
  source: string
  detail: string
}

const { onEvent } = useDemoEvent()

const isMounted = ref(true)
const isRtl = ref(false)
const isDot = ref(true)
const isAllDay = ref(false)
const isCard = ref(false)
const isCompact = ref(false)
const isSelected = ref(false)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isContinuedStart = ref(false)
const isContinuedEnd = ref(false)
const selectedIcon = ref<string | undefined>(undefined)
const selectedTag = ref<DemoTag>('button')
const selectedPalette = ref<DemoPalette>(undefined)

const clickCount = ref(0)
const parentClickCount = ref(0)
const guardedClickCount = ref(0)
const eventLog = ref<EventLogEntry[]>([])

const palettes: readonly { label: string, value: DemoPalette }[] = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' },
  { label: 'Emerald', value: 'emerald' },
  { label: 'Violet', value: 'violet' },
  { label: 'Rose', value: 'rose' },
  { label: 'Amber', value: 'amber' },
  { label: 'Teal', value: 'teal' },
  { label: 'Orange', value: 'orange' },
  { label: 'Red', value: 'red' },
  { label: 'Purple', value: 'purple' }
]

const icons: readonly { label: string, value: string | undefined }[] = [
  { label: 'No Icon', value: undefined },
  { label: 'event', value: 'event' },
  { label: 'star', value: 'star' },
  { label: 'flight', value: 'flight' },
  { label: 'videocam', value: 'videocam' }
]

const tags: readonly DemoTag[] = ['button', 'div', 'a']

const recordEvent = (source: string, detail: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, source, detail },
    ...eventLog.value.slice(0, 19)
  ]
  onEvent(`${source}: ${detail}`)
}

const onPlaygroundClick = (event: MouseEvent): void => {
  clickCount.value += 1
  recordEvent('click', `playground (tag=${selectedTag.value}, target=${(event.currentTarget as HTMLElement | null)?.tagName ?? 'unknown'})`)
}

const onParentWrapperClick = (): void => {
  parentClickCount.value += 1
  recordEvent('parentClick', 'bubbled to parent wrapper')
}

const onNamedEventClick = (name: string): void => {
  guardedClickCount.value += 1
  recordEvent('click', name)
}

const resetPlayground = (): void => {
  isMounted.value = true
  isRtl.value = false
  isDot.value = true
  isAllDay.value = false
  isCard.value = false
  isCompact.value = false
  isSelected.value = false
  isDisabled.value = false
  isReadonly.value = false
  isContinuedStart.value = false
  isContinuedEnd.value = false
  selectedIcon.value = undefined
  selectedTag.value = 'button'
  selectedPalette.value = undefined
  clickCount.value = 0
  parentClickCount.value = 0
  guardedClickCount.value = 0
  eventLog.value = []
}
</script>

<template>
  <D1Page label="CalendarEvent">
    <D1Section label="Default Example">
      <DemoBox class="demo-calendar-event__narrow">
        <D1CalendarEvent
          time="09:30"
          label="Weekly Planning"
          @click="onNamedEventClick('Weekly Planning')"
        />
      </DemoBox>
    </D1Section>

    <D1Section label="Interactive Playground">
      <div class="demo-calendar-event__controls">
        <DemoFlex>
          <D1Button label="Dot" :secondary="!isDot" @click="isDot = !isDot"/>
          <D1Button label="All Day" :secondary="!isAllDay" @click="isAllDay = !isAllDay"/>
          <D1Button label="Card" :secondary="!isCard" @click="isCard = !isCard"/>
          <D1Button label="Compact" :secondary="!isCompact" @click="isCompact = !isCompact"/>
          <D1Button label="Selected" :secondary="!isSelected" @click="isSelected = !isSelected"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="Continued Start" :secondary="!isContinuedStart" @click="isContinuedStart = !isContinuedStart"/>
          <D1Button label="Continued End" :secondary="!isContinuedEnd" @click="isContinuedEnd = !isContinuedEnd"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mount" :secondary="!isMounted" @click="isMounted = !isMounted"/>
          <D1Button label="Reset" outline @click="resetPlayground"/>
        </DemoFlex>

        <DemoFlex>
          <D1Button
            v-for="iconOption in icons"
            :key="iconOption.label"
            :label="`Icon: ${iconOption.label}`"
            :secondary="selectedIcon !== iconOption.value"
            @click="selectedIcon = iconOption.value"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button
            v-for="tagOption in tags"
            :key="tagOption"
            :label="`Tag: <${tagOption}>`"
            :secondary="selectedTag !== tagOption"
            @click="selectedTag = tagOption"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button
            v-for="paletteOption in palettes"
            :key="paletteOption.label"
            :label="paletteOption.label"
            :secondary="selectedPalette !== paletteOption.value"
            @click="selectedPalette = paletteOption.value"
          />
        </DemoFlex>
      </div>

      <div :dir="isRtl ? 'rtl' : 'ltr'" class="demo-calendar-event__stage" @click="onParentWrapperClick">
        <DemoBox class="demo-calendar-event__playground-box">
          <D1CalendarEvent
            v-if="isMounted"
            :dot="isDot"
            :all-day="isAllDay"
            :card="isCard"
            :compact="isCompact"
            :selected="isSelected"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :continued-start="isContinuedStart"
            :continued-end="isContinuedEnd"
            :icon="selectedIcon"
            :tag="selectedTag"
            :palette="selectedPalette"
            :href="selectedTag === 'a' ? '#calendar-event-demo' : undefined"
            time="09:30 – 11:00"
            label="Architecture Sync & Review"
            description="Conference Room 4B · Q4 Planning"
            aria-label="Architecture Sync and Review from 09:30 to 11:00"
            @click="onPlaygroundClick"
          />
        </DemoBox>
      </div>

      <DemoFlex class="demo-calendar-event__metrics">
        <DemoValue label="Event Clicks" :value="clickCount"/>
        <DemoValue label="Parent Wrapper Clicks (stopPropagation)" :value="parentClickCount"/>
        <DemoValue label="Guarded / Named Clicks" :value="guardedClickCount"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="Display Variants">
      <div class="demo-calendar-event__grid">
        <DemoBox label="Default (dot)">
          <D1CalendarEvent time="09:30" label="Weekly Planning" @click="onNamedEventClick('Default (dot)')"/>
        </DemoBox>
        <DemoBox label="No Dot (:dot='false')">
          <D1CalendarEvent :dot="false" time="10:00" label="Plain Event Row" @click="onNamedEventClick('No Dot')"/>
        </DemoBox>
        <DemoBox label="With Icon">
          <D1CalendarEvent icon="event" time="11:00" label="Frontend Summit" palette="emerald" @click="onNamedEventClick('With Icon')"/>
        </DemoBox>
        <DemoBox label="All-Day Banner">
          <D1CalendarEvent all-day icon="flight" label="Winter Offsite Retreat" palette="orange" @click="onNamedEventClick('All-Day Banner')"/>
        </DemoBox>
        <DemoBox label="Timeline Card">
          <D1CalendarEvent card time="14:00 – 15:30" label="UI Architecture Review" description="Room 4B · Design System" palette="teal" @click="onNamedEventClick('Timeline Card')"/>
        </DemoBox>
        <DemoBox label="Compact">
          <D1CalendarEvent compact time="16:00" label="Quick Standup" palette="violet" @click="onNamedEventClick('Compact')"/>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Multi-Day Continuation">
      <div class="demo-calendar-event__grid">
        <DemoBox label="Standalone All-Day">
          <D1CalendarEvent all-day label="Single Day Holiday" palette="purple" @click="onNamedEventClick('Standalone')"/>
        </DemoBox>
        <DemoBox label="Week 1 (continuedEnd)">
          <D1CalendarEvent all-day continued-end label="Q4 Design Sprint" palette="blue" @click="onNamedEventClick('continuedEnd')"/>
        </DemoBox>
        <DemoBox label="Week 2 (continuedStart + continuedEnd)">
          <D1CalendarEvent all-day continued-start continued-end label="Q4 Design Sprint" palette="blue" @click="onNamedEventClick('continuedBoth')"/>
        </DemoBox>
        <DemoBox label="Week 3 (continuedStart)">
          <D1CalendarEvent all-day continued-start label="Q4 Design Sprint" palette="blue" @click="onNamedEventClick('continuedStart')"/>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="States & Interaction Guards">
      <div class="demo-calendar-event__grid">
        <DemoBox label="Selected">
          <D1CalendarEvent selected time="10:00" label="Selected Meeting" @click="onNamedEventClick('Selected')"/>
        </DemoBox>
        <DemoBox label="Disabled (blocks click)">
          <D1CalendarEvent disabled time="11:00" label="Disabled Event" @click="onNamedEventClick('Disabled (should not fire)')"/>
        </DemoBox>
        <DemoBox label="Readonly (blocks click)">
          <D1CalendarEvent readonly time="12:00" label="Readonly Event" @click="onNamedEventClick('Readonly (should not fire)')"/>
        </DemoBox>
        <DemoBox label="Disabled + Selected">
          <D1CalendarEvent disabled selected time="13:00" label="Locked Selection" @click="onNamedEventClick('Disabled+Selected (should not fire)')"/>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Palettes Showcase">
      <div class="demo-calendar-event__grid">
        <DemoBox
          v-for="paletteOption in palettes"
          :key="`palette-${paletteOption.label}`"
          :label="paletteOption.label"
        >
          <div class="demo-calendar-event__stack">
            <D1CalendarEvent
              :palette="paletteOption.value"
              time="09:00"
              :label="`${paletteOption.label} pill`"
              @click="onNamedEventClick(`${paletteOption.label} pill`)"
            />
            <D1CalendarEvent
              :palette="paletteOption.value"
              all-day
              :label="`${paletteOption.label} all-day`"
              @click="onNamedEventClick(`${paletteOption.label} all-day`)"
            />
            <D1CalendarEvent
              :palette="paletteOption.value"
              card
              time="14:00 – 15:00"
              :label="`${paletteOption.label} card`"
              @click="onNamedEventClick(`${paletteOption.label} card`)"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Custom Slot, Tags & Narrow Truncation">
      <div class="demo-calendar-event__grid">
        <DemoBox label="Custom #default & #description slots">
          <D1CalendarEvent card time="15:00" palette="rose" @click="onNamedEventClick('Custom slot')">
            <strong>Live</strong>&nbsp;<span>Release Checklist</span>
            <template #description>
              <span>Room 2A · Streaming</span>
            </template>
          </D1CalendarEvent>
        </DemoBox>
        <DemoBox label="Tag <div />">
          <D1CalendarEvent tag="div" time="16:00" label="Div Container Event" @click="onNamedEventClick('Div tag')"/>
        </DemoBox>
        <DemoBox label="Tag <a />">
          <D1CalendarEvent tag="a" href="#event-link" icon="star" label="Anchor Link Event" palette="amber"/>
        </DemoBox>
        <DemoBox label="Narrow Container (140px)">
          <div class="demo-calendar-event__tiny">
            <D1CalendarEvent time="09:30" label="Very Long Unbreakable Event Title For Ellipsis Testing"/>
            <D1CalendarEvent card time="10:00 – 11:30" label="Narrow Timeline Card With Long Title" palette="blue"/>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-calendar-event__empty">
          Click any event above to inspect emitted events.
        </div>
        <ul v-else class="demo-calendar-event__log">
          <li v-for="entry in eventLog" :key="entry.index">
            #{{ entry.index }} [{{ entry.source }}] {{ entry.detail }}
          </li>
        </ul>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
.demo-calendar-event {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__stage {
    margin-bottom: 16px;
  }

  &__playground-box {
    max-width: 320px;
  }

  &__narrow {
    max-width: 260px;
  }

  &__tiny {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 140px;
  }

  &__metrics {
    margin-top: 8px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 12px;
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__empty {
    opacity: 0.7;
  }

  &__log {
    margin: 0;
    padding-left: 18px;
    font-size: 13px;
    line-height: 1.5;
  }
}
</style>
