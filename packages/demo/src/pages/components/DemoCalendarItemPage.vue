<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarDateString, CalendarItemExpose } from '@dxtmisha/constructor/CalendarItem'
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
const itemRef = ref<CalendarItemExpose>()
const eventLog = ref<EventLogEntry[]>([])
const isMounted = ref(true)
const isRtl = ref(false)
const isSkeleton = ref(false)
const isStaticSkeleton = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isToday = ref(true)
const isOutside = ref(false)
const isFocused = ref(false)
const palette = ref<'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | undefined>(undefined)
const lastSelected = ref<string>('none')
const lastHovered = ref<string>('none')
const lastFocused = ref<string>('none')
const interactiveSelected = ref<CalendarDateString>('2026-05-14')

const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Violet', value: 'violet' as const },
  { label: 'Rose', value: 'rose' as const },
  { label: 'Amber', value: 'amber' as const }
]

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
  onEvent(`${name}: ${payload}`)
}

const onSelect = (_event: MouseEvent, value?: CalendarDateString): void => {
  lastSelected.value = value ?? 'undefined'
  if (value) {
    interactiveSelected.value = value
  }
  recordEvent('select', value ?? 'undefined')
}

const onHover = (_event: MouseEvent, value?: CalendarDateString): void => {
  lastHovered.value = value ?? 'undefined'
  recordEvent('hover', value ?? 'undefined')
}

const onFocus = (_event: FocusEvent, value?: CalendarDateString): void => {
  lastFocused.value = value ?? 'undefined'
  recordEvent('focus', value ?? 'undefined')
}

const triggerExposeFocus = (): void => {
  itemRef.value?.focus()
  recordEvent('expose.focus', 'called')
}

const clearLog = (): void => {
  eventLog.value = []
}

const daysRow = [
  { value: '2026-05-11', label: '11', ariaLabel: 'May 11, 2026', rangeStart: true, inRange: true, selected: true },
  { value: '2026-05-12', label: '12', ariaLabel: 'May 12, 2026', inRange: true },
  { value: '2026-05-13', label: '13', ariaLabel: 'May 13, 2026', inRange: true },
  { value: '2026-05-14', label: '14', ariaLabel: 'May 14, 2026', inRange: true, today: true },
  { value: '2026-05-15', label: '15', ariaLabel: 'May 15, 2026', rangeEnd: true, inRange: true, selected: true }
]

const continuationWeek1 = [
  { value: '2026-05-06', label: '6', ariaLabel: 'May 6, 2026' },
  { value: '2026-05-07', label: '7', ariaLabel: 'May 7, 2026' },
  { value: '2026-05-08', label: '8', ariaLabel: 'May 8, 2026' },
  { value: '2026-05-09', label: '9', ariaLabel: 'May 9, 2026' },
  { value: '2026-05-10', label: '10', ariaLabel: 'May 10, 2026', rangeStart: true, inRange: true, selected: true, edgeEnd: true }
]

const continuationWeek2 = [
  { value: '2026-05-11', label: '11', ariaLabel: 'May 11, 2026', inRange: true, edgeStart: true },
  { value: '2026-05-12', label: '12', ariaLabel: 'May 12, 2026', inRange: true },
  { value: '2026-05-13', label: '13', ariaLabel: 'May 13, 2026', inRange: true },
  { value: '2026-05-14', label: '14', ariaLabel: 'May 14, 2026', rangeEnd: true, inRange: true, selected: true },
  { value: '2026-05-15', label: '15', ariaLabel: 'May 15, 2026' }
]
</script>

<template>
  <D1Page label="CalendarItem">
    <D1Section label="Interactive Controls">
      <div class="demo-calendar-item__controls">
        <DemoFlex>
          <D1Button label="Toggle Today" :secondary="!isToday" @click="isToday = !isToday"/>
          <D1Button label="Toggle Outside" :secondary="!isOutside" @click="isOutside = !isOutside"/>
          <D1Button label="Toggle Focused" :secondary="!isFocused" @click="isFocused = !isFocused"/>
          <D1Button label="Toggle Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Toggle Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="Toggle Skeleton" :secondary="!isSkeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button label="Toggle RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Toggle Mount" :secondary="!isMounted" @click="isMounted = !isMounted"/>
          <D1Button label="Expose focus()" outline @click="triggerExposeFocus"/>
          <D1Button label="Clear Log" outline @click="clearLog"/>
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
        </DemoFlex>
      </div>
    </D1Section>

    <D1Section label="1. Default & Interactive Cell">
      <DemoBox class="demo-calendar-item__sandbox" :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Skeleton :active="isSkeleton">
          <div class="demo-calendar-item__row">
          <D1CalendarItem
            v-if="isMounted"
            ref="itemRef"
            value="2026-05-14"
            label="14"
            aria-label="May 14, 2026"
            :today="isToday"
            :outside="isOutside"
            :focused="isFocused"
            :selected="interactiveSelected === '2026-05-14'"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :is-skeleton="isSkeleton"
            :palette="palette"
            @select="onSelect"
            @hover="onHover"
            @focus="onFocus"
          />
          <D1CalendarItem
            value="2026-05-15"
            label="15"
            aria-label="May 15, 2026"
            :outside="isOutside"
            :selected="interactiveSelected === '2026-05-15'"
            :disabled="isDisabled"
            :readonly="isReadonly"
            :is-skeleton="isSkeleton"
            :palette="palette"
            @select="onSelect"
            @hover="onHover"
            @focus="onFocus"
          />
          </div>
        </D1Skeleton>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Selected" :value="interactiveSelected"/>
        <DemoValue label="Last Select" :value="lastSelected"/>
        <DemoValue label="Last Hover" :value="lastHovered"/>
        <DemoValue label="Last Focus" :value="lastFocused"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. All Day States & Combinations">
      <DemoBox>
        <div class="demo-calendar-item__states">
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">default</span>
            <D1CalendarItem value="2026-05-01" label="1" aria-label="May 1, 2026"/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">today</span>
            <D1CalendarItem value="2026-05-02" label="2" aria-label="May 2, 2026" today/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">selected</span>
            <D1CalendarItem value="2026-05-03" label="3" aria-label="May 3, 2026" selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">today + selected</span>
            <D1CalendarItem value="2026-05-04" label="4" aria-label="May 4, 2026" today selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">focused</span>
            <D1CalendarItem value="2026-05-05" label="5" aria-label="May 5, 2026" focused/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">selected + focused</span>
            <D1CalendarItem value="2026-05-09" label="9" aria-label="May 9, 2026" selected focused/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">outside</span>
            <D1CalendarItem value="2026-04-30" label="30" aria-label="April 30, 2026" outside/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">disabled</span>
            <D1CalendarItem value="2026-05-06" label="6" aria-label="May 6, 2026" disabled/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">readonly</span>
            <D1CalendarItem value="2026-05-07" label="7" aria-label="May 7, 2026" readonly/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">skeleton</span>
            <D1Skeleton :active="isStaticSkeleton">
              <D1CalendarItem value="2026-05-29" label="29" aria-label="May 29, 2026" is-skeleton/>
            </D1Skeleton>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">hidden</span>
            <D1CalendarItem value="2026-05-08" label="8" aria-label="May 8, 2026" hidden/>
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="2b. Sizes (xs / sm / md / lg / xl)">
      <DemoBox>
        <div class="demo-calendar-item__states">
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">xs (28px)</span>
            <D1CalendarItem size="xs" value="2026-05-14" label="14" aria-label="May 14, 2026" selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">sm (32px)</span>
            <D1CalendarItem size="sm" value="2026-05-14" label="14" aria-label="May 14, 2026" selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">md (36px)</span>
            <D1CalendarItem size="md" value="2026-05-14" label="14" aria-label="May 14, 2026" selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">lg (40px)</span>
            <D1CalendarItem size="lg" value="2026-05-14" label="14" aria-label="May 14, 2026" selected/>
          </div>
          <div class="demo-calendar-item__cell">
            <span class="demo-calendar-item__caption">xl (48px)</span>
            <D1CalendarItem size="xl" value="2026-05-14" label="14" aria-label="May 14, 2026" selected/>
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="3. Range, Hover & Week-Continuation Connectors (LTR / RTL)">
      <div class="demo-calendar-item__grid-2">
        <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
          <div class="demo-calendar-item__caption">Closed range (11–15), hover preview (18–22), single-day range (25)</div>
          <div class="demo-calendar-item__range" role="grid" aria-label="Range connector preview">
            <div role="row" class="demo-calendar-item__strip">
              <D1CalendarItem
                v-for="day in daysRow"
                :key="day.value"
                v-bind="day"
                @select="onSelect"
                @hover="onHover"
              />
            </div>
            <div role="row" class="demo-calendar-item__strip">
              <D1CalendarItem value="2026-05-18" label="18" aria-label="May 18, 2026" hover-start in-hover-range/>
              <D1CalendarItem value="2026-05-19" label="19" aria-label="May 19, 2026" in-hover-range/>
              <D1CalendarItem value="2026-05-20" label="20" aria-label="May 20, 2026" in-hover-range/>
              <D1CalendarItem value="2026-05-21" label="21" aria-label="May 21, 2026" in-hover-range/>
              <D1CalendarItem value="2026-05-22" label="22" aria-label="May 22, 2026" hover-end in-hover-range/>
            </div>
            <div role="row" class="demo-calendar-item__strip">
              <D1CalendarItem value="2026-05-23" label="23" aria-label="May 23, 2026"/>
              <D1CalendarItem value="2026-05-24" label="24" aria-label="May 24, 2026"/>
              <D1CalendarItem value="2026-05-25" label="25" aria-label="May 25, 2026" range-start range-end in-range selected/>
              <D1CalendarItem value="2026-05-26" label="26" aria-label="May 26, 2026"/>
              <D1CalendarItem value="2026-05-27" label="27" aria-label="May 27, 2026"/>
            </div>
          </div>
        </DemoBox>

        <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
          <div class="demo-calendar-item__caption">Cross-week continuation (10 → 11: flat outer edges, no rounding)</div>
          <div class="demo-calendar-item__range" role="grid" aria-label="Cross-week continuation preview">
            <div role="row" class="demo-calendar-item__strip">
              <D1CalendarItem v-for="day in continuationWeek1" :key="day.value" v-bind="day"/>
            </div>
            <div role="row" class="demo-calendar-item__strip">
              <D1CalendarItem v-for="day in continuationWeek2" :key="day.value" v-bind="day"/>
            </div>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="4. Palettes & Custom Slots (#default, #extra)">
      <DemoBox>
        <div class="demo-calendar-item__states">
          <D1CalendarItem value="2026-05-10" label="10" aria-label="May 10, 2026" selected palette="blue"/>
          <D1CalendarItem value="2026-05-11" label="11" aria-label="May 11, 2026" selected palette="emerald"/>
          <D1CalendarItem value="2026-05-12" label="12" aria-label="May 12, 2026" selected palette="rose"/>
          <D1CalendarItem value="2026-05-16" label="16" aria-label="May 16, 2026" selected palette="violet"/>
          <D1CalendarItem value="2026-05-17" label="17" aria-label="May 17, 2026" selected palette="amber"/>
          <D1CalendarItem value="2026-05-13" label="13" aria-label="May 13, 2026" today>
            <template #default="{ label }"><strong>{{ label }}</strong></template>
            <template #extra><span class="demo-calendar-item__dot"/></template>
          </D1CalendarItem>
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-calendar-item__caption">No events yet. Interact with any cell above.</div>
        <div v-else class="demo-calendar-item__log">
          <div v-for="entry in eventLog" :key="entry.index" class="demo-calendar-item__log-row">
            #{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}
          </div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-calendar-item {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__row {
    @include ui.flexX;
    gap: var(--d1-sys-spacing-sm);
  }

  &__states {
    display: flex;
    flex-wrap: wrap;
    gap: var(--d1-sys-spacing-md);
    align-items: center;
  }

  &__cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--d1-sys-spacing-x);
    min-width: 64px;
  }

  &__caption {
    font-size: var(--d1-sys-font-size-xs);
    margin-bottom: var(--d1-sys-spacing-xs);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__range {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-sm);
    max-width: 240px;
  }

  &__strip {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: var(--d1-sys-rounded-full);
    @include ui.paletteBackground(var(--d1-sys-palette-primary));
    transform: translateY(10px);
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
