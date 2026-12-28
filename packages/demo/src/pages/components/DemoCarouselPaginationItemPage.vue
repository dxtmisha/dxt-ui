<script setup lang="ts">
import { nextTick, ref, type Ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { CarouselPaginationItemExpose } from '@dxtmisha/constructor/CarouselPaginationItem'
import type { CarouselPaginationItemProps } from '@dxtmisha/d1/D1CarouselPaginationItem'

import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const typeOptions: ReadonlyArray<NonNullable<CarouselPaginationItemProps['type']>> = [
  'bullet',
  'dot',
  'line'
]

const scaleOptions: ReadonlyArray<NonNullable<CarouselPaginationItemProps['scale']>> = [
  'none',
  'xs',
  'sm',
  'md'
]

const paletteOptions: ReadonlyArray<NonNullable<CarouselPaginationItemProps['palette']>> = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'black',
  'white'
]

const activeType = ref<NonNullable<CarouselPaginationItemProps['type']>>('dot')
const isReactiveVertical = ref<boolean>(false)
const activeScale = ref<NonNullable<CarouselPaginationItemProps['scale']>>('md')
const isReactiveSelected = ref<boolean>(true)
const isReactiveReadonly = ref<boolean>(false)
const isReactiveDisabled = ref<boolean>(false)

const selectedSlide = ref<number>(1)
const selectedSlotSlide = ref<number>(2)
const blockedClickCount = ref<number>(0)

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')

const exposeItemReference = ref<CarouselPaginationItemExpose | null>(null)
const isExposeSelected = ref<boolean>(false)
const exposeOutput = ref<string>('Use buttons to inspect exposed methods')

const isLifecycleMounted = ref<boolean>(true)

const textSlideCallback = (): string => 'Callback slide [index]'

const handleItemClick = (
  mouseEvent: MouseEvent,
  payload: EventClickValue
): void => {
  onEvent('click', payload)
  eventPayload.value = JSON.stringify({
    eventType: mouseEvent.type,
    value: payload.value,
    detail: payload.detail
  })
}

const handleItemClickLite = (payload: EventClickValue): void => {
  selectedSlide.value = Number(payload.value)
  onEvent('clickLite', payload)
  eventPayload.value = JSON.stringify(payload)
}

const handleBlockedClick = (): void => {
  blockedClickCount.value += 1
}

const handleSlotSelect = (payload: EventClickValue): void => {
  selectedSlotSlide.value = Number(payload.value)
}

const getKeyboardTarget = (key: string, current: number, total: number): number | undefined => {
  const targets: Record<string, number> = {
    ArrowRight: Math.min(current + 1, total),
    ArrowLeft: Math.max(current - 1, 1),
    Home: 1,
    End: total
  }

  return targets[key]
}

// Horizontal arrows are mirrored in right-to-left layouts
const getLogicalKey = (key: string, isRtl: boolean): string => {
  if (isRtl && key === 'ArrowRight') {
    return 'ArrowLeft'
  }

  if (isRtl && key === 'ArrowLeft') {
    return 'ArrowRight'
  }

  return key
}

// Outside CarouselPagination the parent tablist owns arrow navigation
const handleTablistKeydown = async (
  event: KeyboardEvent,
  selected: Ref<number>,
  total: number
): Promise<void> => {
  const tablist = event.currentTarget as HTMLElement
  const target = getKeyboardTarget(
    getLogicalKey(event.key, getComputedStyle(tablist).direction === 'rtl'),
    selected.value,
    total
  )

  if (target === undefined) {
    return
  }

  event.preventDefault()
  selected.value = target

  await nextTick()
  tablist.querySelector<HTMLElement>(`[data-value="${target}"]`)?.focus()
}

const onInteractiveKeydown = (event: KeyboardEvent): Promise<void> =>
  handleTablistKeydown(event, selectedSlide, 5)

const onSlotKeydown = (event: KeyboardEvent): Promise<void> =>
  handleTablistKeydown(event, selectedSlotSlide, 4)

const inspectExpose = async (): Promise<void> => {
  await nextTick()
  if (!exposeItemReference.value) {
    return
  }

  exposeOutput.value = JSON.stringify({
    value: exposeItemReference.value.getValue?.(),
    detail: exposeItemReference.value.getDetail?.(),
    isSelected: exposeItemReference.value.isSelected()
  })
}

const toggleExposeSelected = async (): Promise<void> => {
  isExposeSelected.value = !isExposeSelected.value
  await inspectExpose()
}
</script>

<template>
  <D1Page label="CarouselPaginationItem">
    <D1Section description="Individual interactive pagination indicator button with WAI-ARIA tab semantics, dynamic scale variants, and roving tabindex.">
      <D1Group label="Types & Vertical Orientation (bullet, dot, line, vertical)">
        <DemoFlex align="center">
          <DemoBox v-for="typeOption in typeOptions" :key="`horiz-${typeOption}`">
            <div class="demo-carousel-pagination-item-page__label">Horizontal {{ typeOption }} (default / selected)</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                :data-testid="`demo-cpi-type-${typeOption}-default`"
                :type="typeOption"
                :value="1"
              />
              <D1CarouselPaginationItem
                :data-testid="`demo-cpi-type-${typeOption}-selected`"
                :type="typeOption"
                :value="2"
                selected
              />
            </div>
          </DemoBox>

          <DemoBox v-for="typeOption in typeOptions" :key="`vert-${typeOption}`">
            <div class="demo-carousel-pagination-item-page__label">Vertical {{ typeOption }} (default / selected)</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                :data-testid="`demo-cpi-vertical-${typeOption}-default`"
                :type="typeOption"
                :value="1"
                vertical
              />
              <D1CarouselPaginationItem
                :data-testid="`demo-cpi-vertical-${typeOption}-selected`"
                :type="typeOption"
                :value="2"
                vertical
                selected
              />
            </div>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="States, Types & Scale Variants (type, vertical, none, xs, sm, md)">
        <DemoFlex>
          <D1Button
            v-for="typeOption in typeOptions"
            :key="`reactive-type-${typeOption}`"
            :data-testid="`demo-cpi-type-btn-${typeOption}`"
            :label="`type: ${typeOption}`"
            size="sm"
            :outline="activeType !== typeOption"
            @click="activeType = typeOption"
          />
          <D1Button
            data-testid="demo-cpi-toggle-vertical"
            label="Toggle vertical"
            size="sm"
            :outline="!isReactiveVertical"
            @click="isReactiveVertical = !isReactiveVertical"
          />
          <D1Button
            v-for="scaleOption in scaleOptions"
            :key="scaleOption"
            :data-testid="`demo-cpi-scale-btn-${scaleOption}`"
            :label="`scale: ${scaleOption}`"
            size="sm"
            :outline="activeScale !== scaleOption"
            @click="activeScale = scaleOption"
          />
          <D1Button
            data-testid="demo-cpi-toggle-selected"
            label="Toggle selected"
            size="sm"
            :outline="!isReactiveSelected"
            @click="isReactiveSelected = !isReactiveSelected"
          />
          <D1Button
            data-testid="demo-cpi-toggle-readonly"
            label="Toggle readonly"
            size="sm"
            :outline="!isReactiveReadonly"
            @click="isReactiveReadonly = !isReactiveReadonly"
          />
          <D1Button
            data-testid="demo-cpi-toggle-disabled"
            label="Toggle disabled"
            size="sm"
            :outline="!isReactiveDisabled"
            @click="isReactiveDisabled = !isReactiveDisabled"
          />
        </DemoFlex>
        <DemoValue
          label="Reactive State"
          :value="{
            type: activeType,
            vertical: isReactiveVertical,
            scale: activeScale,
            selected: isReactiveSelected,
            readonly: isReactiveReadonly,
            disabled: isReactiveDisabled
          }"
        />
        <DemoFlex align="center">
          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Reactive</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                data-testid="demo-cpi-reactive"
                :value="1"
                :type="activeType"
                :vertical="isReactiveVertical"
                :scale="activeScale"
                :selected="isReactiveSelected"
                :readonly="isReactiveReadonly"
                :disabled="isReactiveDisabled"
              />
            </div>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Static Scales</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                v-for="scaleOption in scaleOptions"
                :key="`static-scale-${scaleOption}`"
                :data-testid="`demo-cpi-static-scale-${scaleOption}`"
                :value="scaleOption"
                :scale="scaleOption"
                selected
              />
            </div>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">State Combinations</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem data-testid="demo-cpi-state-default" :value="1"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-selected" :value="2" selected/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-readonly" :value="3" readonly/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-disabled" :value="4" disabled/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-selected-readonly" :value="5" selected readonly/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-selected-disabled" :value="6" selected disabled/>
              <D1CarouselPaginationItem data-testid="demo-cpi-state-readonly-disabled" :value="7" readonly disabled/>
            </div>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Palettes (All 24 Tokens)">
        <DemoFlex align="center">
          <DemoBox v-for="paletteName in paletteOptions" :key="paletteName">
            <div class="demo-carousel-pagination-item-page__label">{{ paletteName }}</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                :data-testid="`demo-cpi-palette-${paletteName}`"
                :value="paletteName"
                :palette="paletteName"
                selected
                class="demo-carousel-pagination-item-page__pill"
              >
                <span>1</span>
              </D1CarouselPaginationItem>
            </div>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Interactive Selection, Events & Blocked Guards">
        <DemoFlex align="center">
          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Interactive Tablist</div>
            <div
              role="tablist"
              aria-label="Interactive slides"
              class="demo-carousel-pagination-item-page__row demo-carousel-pagination-item-page__row--targets"
              @keydown="onInteractiveKeydown"
            >
              <D1CarouselPaginationItem
                v-for="slideNumber in 5"
                :key="slideNumber"
                :data-testid="`demo-cpi-interactive-${slideNumber}`"
                :value="slideNumber"
                :index="slideNumber"
                :detail="{ slide: slideNumber, group: 'interactive' }"
                :selected="selectedSlide === slideNumber"
                @click="handleItemClick"
                @click-lite="handleItemClickLite"
              />
            </div>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Blocked (readonly & disabled)</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                data-testid="demo-cpi-blocked-readonly"
                :value="10"
                readonly
                @click="handleBlockedClick"
                @click-lite="handleBlockedClick"
              />
              <D1CarouselPaginationItem
                data-testid="demo-cpi-blocked-disabled"
                :value="11"
                disabled
                @click="handleBlockedClick"
                @click-lite="handleBlockedClick"
              />
            </div>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Selected Slide" :value="selectedSlide"/>
        <DemoValue label="Event Name" :value="eventName"/>
        <DemoValue label="Event Payload" :value="eventPayload"/>
        <DemoValue label="Blocked Click Count" :value="blockedClickCount"/>
      </D1Group>

      <D1Group label="Scoped #default Slot ({ value, selected })">
        <DemoBox>
          <div
            role="tablist"
            aria-label="Numbered slides"
            class="demo-carousel-pagination-item-page__row"
            @keydown="onSlotKeydown"
          >
            <D1CarouselPaginationItem
              v-for="slideNumber in 4"
              :key="`slot-${slideNumber}`"
              :data-testid="`demo-cpi-slot-${slideNumber}`"
              :value="slideNumber"
              :selected="selectedSlotSlide === slideNumber"
              class="demo-carousel-pagination-item-page__pill"
              @click-lite="handleSlotSelect"
            >
              <template #default="{ value, selected }">
                <span>{{ selected ? `[${value}]` : value }}</span>
              </template>
            </D1CarouselPaginationItem>
          </div>
        </DemoBox>
        <DemoValue label="Slot Selected" :value="selectedSlotSlide"/>
      </D1Group>

      <D1Group label="Programmatic Expose (getValue, getDetail, isSelected)">
        <DemoFlex align="center">
          <D1CarouselPaginationItem
            ref="exposeItemReference"
            data-testid="demo-cpi-expose"
            :value="7"
            :detail="{ key: 'featured-slide' }"
            :selected="isExposeSelected"
          />
          <D1Button
            data-testid="demo-cpi-expose-inspect"
            size="sm"
            outline
            label="Inspect Expose"
            @click="inspectExpose"
          />
          <D1Button
            data-testid="demo-cpi-expose-toggle"
            size="sm"
            outline
            label="Toggle Selected"
            @click="toggleExposeSelected"
          />
        </DemoFlex>
        <DemoValue label="Expose Output" :value="exposeOutput"/>
      </D1Group>

      <D1Group label="Accessibility (ariaLabel & textSlide)">
        <DemoFlex align="center">
          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Default textSlide</div>
            <D1CarouselPaginationItem data-testid="demo-cpi-a11y-default" :value="1" selected/>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Custom textSlide string</div>
            <D1CarouselPaginationItem
              data-testid="demo-cpi-a11y-template"
              :value="2"
              text-slide="Go to step [index]"
            />
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Callback textSlide</div>
            <D1CarouselPaginationItem
              data-testid="demo-cpi-a11y-callback"
              :value="3"
              :text-slide="textSlideCallback"
            />
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Explicit ariaLabel override</div>
            <D1CarouselPaginationItem
              data-testid="demo-cpi-a11y-override"
              :value="4"
              aria-label="Cover image slide"
              text-slide="Ignored [index]"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Boundary Values, Data Types & Narrow Container">
        <DemoFlex align="center">
          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Numeric 0 & String "0"</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-zero" :value="0" :index="0"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-zero-str" value="0" index="0"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-negative" :value="-1"/>
            </div>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Empty, null, undefined & link props</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-empty" value="" href="#slide" to="/slide"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-target" :value="1" href="https://example.com" target="_blank"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-null" :value="null"/>
              <D1CarouselPaginationItem data-testid="demo-cpi-bnd-undefined"/>
            </div>
          </DemoBox>

          <DemoBox>
            <div class="demo-carousel-pagination-item-page__label">Unicode & XSS Escaping</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                data-testid="demo-cpi-bnd-unicode"
                :value="1"
                text-slide="Trang [index] — Tiếng Việt 🚀"
              />
              <D1CarouselPaginationItem
                data-testid="demo-cpi-bnd-xss"
                :value="2"
                aria-label="<img src=x onerror=alert(1)>"
                class="demo-carousel-pagination-item-page__pill"
              >
                <span>&lt;img src=x onerror=alert(1)&gt;</span>
              </D1CarouselPaginationItem>
            </div>
          </DemoBox>

          <DemoBox class="demo-carousel-pagination-item-page__narrow" size="sm">
            <div class="demo-carousel-pagination-item-page__label">Narrow Container</div>
            <div class="demo-carousel-pagination-item-page__row">
              <D1CarouselPaginationItem
                v-for="slideNumber in 8"
                :key="`narrow-${slideNumber}`"
                :value="slideNumber"
                :selected="slideNumber === 3"
              />
            </div>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Lifecycle & Conditional Mount (v-if)">
        <DemoFlex align="center">
          <D1Button
            data-testid="demo-cpi-mount-toggle"
            size="sm"
            outline
            :label="isLifecycleMounted ? 'Unmount Item' : 'Mount Item'"
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
          <D1CarouselPaginationItem
            v-if="isLifecycleMounted"
            data-testid="demo-cpi-conditional"
            :value="1"
            selected
          />
        </DemoFlex>
        <DemoValue label="Mounted" :value="isLifecycleMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-carousel-pagination-item-page {
  &__label {
    margin-bottom: 8px;
    font-size: 12px;
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;

    &--targets {
      gap: 16px;
    }
  }

  &__pill {
    width: auto;
    height: auto;
    padding: 4px 10px;
    font-size: 12px;
  }

  &__narrow {
    max-width: 160px;
  }
}
</style>
