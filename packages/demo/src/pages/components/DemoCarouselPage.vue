<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type {
  CarouselChangeDetail,
  CarouselExpose,
  CarouselScrollDetail
} from '@dxtmisha/constructor/Carousel'
import type { CarouselItemListItem } from '@dxtmisha/constructor/CarouselItem'
import type { CarouselProps } from '@dxtmisha/d1/D1Carousel'
import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const createSlides = (count: number, prefix: string = 'Slide', seedOffset: number = 0): CarouselItemListItem[] => {
  return Array.from({ length: count }, (_item, index) => {
    const number = index + 1
    const seed = seedOffset + number
    return {
      key: `${prefix}-${number}`,
      value: `${prefix.toLowerCase()}-${number}`,
      image: `https://picsum.photos/1200/700?random=${seed}`,
      imageAttrs: {
        alt: `${prefix} ${number}`
      }
    }
  })
}

const basicSlides = createSlides(8, 'Slide', 100)
const threeSlides = createSlides(5, 'Card', 120)
const singleSlide = createSlides(1, 'Single', 140)
const twelveSlides = createSlides(12, 'Banner', 160)
const tenSlides = createSlides(10, 'Page', 180)
const emptySlides: CarouselItemListItem[] = []

const arrowsPositions: NonNullable<CarouselProps['arrowsPosition']>[] = ['inside', 'outside', 'top', 'bottom']
const paginationPositions: NonNullable<CarouselProps['paginationPosition']>[] = ['outside', 'inside', 'top']
const paginationTypes = ['bullet', 'dot', 'line', 'fraction', 'progressbar'] as const
const snapModes: NonNullable<CarouselProps['snap']>[] = ['mandatory', 'proximity', 'none']
const snapAlignModes: NonNullable<CarouselProps['snapAlign']>[] = ['start', 'center', 'end', 'none']
const alignModes: NonNullable<CarouselProps['align']>[] = ['stretch', 'start', 'center', 'end']
const paletteList: NonNullable<CarouselProps['palette']>[] = ['blue', 'emerald', 'rose', 'violet', 'amber']

const { eventName, onEvent } = useDemoEvent()
const eventLog = ref<string[]>([])
const lastEventPayload = ref<string>('No events yet')

const appendLog = (name: string, payload: unknown): void => {
  const serialized = JSON.stringify(payload)
  onEvent(name, payload)
  lastEventPayload.value = serialized
  eventLog.value = [`${name}: ${serialized}`, ...eventLog.value].slice(0, 12)
}

const clearLog = (): void => {
  eventLog.value = []
  lastEventPayload.value = 'No events yet'
}

// 1. Basic & v-model:selected
const selectedBasic = ref<number>(1)

// 2. Custom #item & default slot
const selectedSlotDefault = ref<number>(2)
const selectedSlotItem = ref<number>(1)

// 3. Autoplay & loop
const autoplayEnabled = ref<boolean>(false)
const autoplayDirection = ref<'next' | 'previous'>('next')
const pauseOnHover = ref<boolean>(true)
const pauseOnFocus = ref<boolean>(true)
const pauseOnInteraction = ref<boolean>(false)
const autoplayPlayingState = ref<boolean>(false)
const selectedAutoplay = ref<number>(1)

// 4. Drag & wheel
const selectedDrag = ref<number>(1)
const selectedWheel = ref<number>(1)

// 5. Expose & events
const exposeReference = ref<CarouselExpose | null>(null)
const selectedExpose = ref<number>(1)
const exposeStatus = ref<string>('Click any control to inspect exposed API')

const readExposeStatus = async (): Promise<void> => {
  await nextTick()
  if (!exposeReference.value) {
    return
  }

  exposeStatus.value = JSON.stringify({
    selected: exposeReference.value.getSelected(),
    count: exposeReference.value.getCount(),
    visibleCount: exposeReference.value.getVisibleCount(),
    isPlaying: exposeReference.value.isPlaying(),
    isStart: exposeReference.value.isStart(),
    isEnd: exposeReference.value.isEnd()
  })
}

const callExpose = async (action: () => void): Promise<void> => {
  action()
  await readExposeStatus()
}

const handleChange = (selected: number, detail: CarouselChangeDetail): void => {
  appendLog('change', { selected, ...detail })
}

const handleScroll = (detail: CarouselScrollDetail): void => {
  onEvent('scroll', detail)
}

const handleAutoplayChange = (playing: boolean): void => {
  autoplayPlayingState.value = playing
  appendLog('autoplayChange', { playing })
}

const handleClickLite = (value: EventClickValue): void => {
  appendLog('clickLite', value)
}

// 6. Accessibility & hideUnselected
const hideUnselected = ref<boolean>(true)
const nestedActionCount = ref<number>(0)

// 7. Palette & theme
const activePalette = ref<NonNullable<CarouselProps['palette']>>('blue')
const selectedRtl = ref<number>(1)
const selectedDark = ref<number>(1)
const selectedVertical = ref<number>(1)

// 8. Boundaries & XSS
const xssPayload = '<img src=x onerror="window.__xssExecuted=true">'
const longUnbroken = 'A'.repeat(48)
const isMountedLifecycle = ref<boolean>(true)

const alignHeights = [96, 170, 124]
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Carousel">
    <D1Section description="Single-slide carousel powered by native CSS Scroll Snap with navigation arrows, pagination, autoplay, desktop drag, keyboard controls, and WAI-ARIA semantics.">
      <!-- 1. Basic & v-model:selected -->
      <D1Group label="Basic & v-model:selected (list mode)">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-basic">
          <D1Carousel
            v-model:selected="selectedBasic"
            :list="basicSlides"
            @change="handleChange"
            @reach-start="appendLog('reachStart', {})"
            @reach-end="appendLog('reachEnd', {})"
            @scroll="handleScroll"
          />
        </div>
        <DemoFlex>
          <D1Button label="Slide 1" size="sm" secondary data-testid="demo-basic-go-1" @click="selectedBasic = 1"/>
          <D1Button label="Slide 3" size="sm" secondary data-testid="demo-basic-go-3" @click="selectedBasic = 3"/>
          <D1Button label="Slide 5" size="sm" secondary data-testid="demo-basic-go-5" @click="selectedBasic = 5"/>
          <D1Button label="Slide 8" size="sm" secondary data-testid="demo-basic-go-8" @click="selectedBasic = 8"/>
          <D1Button label="Reset" size="sm" outline data-testid="demo-basic-reset" @click="selectedBasic = 1"/>
          <DemoValue label="Selected" :value="selectedBasic" data-testid="demo-basic-value"/>
        </DemoFlex>
      </D1Group>

      <!-- 2. Default slot & scoped #item slot -->
      <D1Group label="Slots: #default and scoped #item">
        <DemoFlex>
          <DemoBox class="demo-carousel-page__half" label="#default with D1CarouselItem" data-testid="demo-carousel-default-slot">
            <D1Carousel v-model:selected="selectedSlotDefault">
              <template #default="{ selected, total, isStart, isEnd }">
                <D1CarouselItem :slide="1" :total="total" :selected="selected === 1">
                  <div class="demo-carousel-page__card demo-carousel-page__card--blue">
                    <strong>Default Slide 1</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
                <D1CarouselItem :slide="2" :total="total" :selected="selected === 2">
                  <div class="demo-carousel-page__card demo-carousel-page__card--teal">
                    <strong>Default Slide 2</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
                <D1CarouselItem :slide="3" :total="total" :selected="selected === 3">
                  <div class="demo-carousel-page__card demo-carousel-page__card--violet">
                    <strong>Default Slide 3</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
              </template>
            </D1Carousel>
            <DemoValue label="Default Slot Selected" :value="selectedSlotDefault"/>
          </DemoBox>

          <DemoBox class="demo-carousel-page__half" label="Scoped #item slot" data-testid="demo-carousel-item-slot">
            <D1Carousel v-model:selected="selectedSlotItem" :list="threeSlides">
              <template #item="{ item, index, selected }">
                <div class="demo-carousel-page__card demo-carousel-page__card--surface">
                  <strong>#item {{ index + 1 }} ({{ item.value }})</strong>
                  <span>{{ selected ? 'Selected slide' : 'Inactive slide' }}</span>
                </div>
              </template>
            </D1Carousel>
            <DemoValue label="#item Selected" :value="selectedSlotItem"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 3. Arrows & pagination positions -->
      <D1Group label="Arrows & Pagination Positions">
        <div class="demo-carousel-page__grid-2">
          <DemoBox
            v-for="position in arrowsPositions"
            :key="position"
            :label="`arrowsPosition='${position}'`"
            :data-testid="`demo-carousel-arrows-${position}`"
          >
            <D1Carousel
              :list="threeSlides"
              :arrows-position="position"
              :pagination-position="position === 'inside' ? 'outside' : 'inside'"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="position in paginationPositions"
            :key="position"
            :label="`paginationPosition='${position}'`"
            :data-testid="`demo-carousel-pagination-pos-${position}`"
          >
            <D1Carousel
              :list="threeSlides"
              :pagination-position="position"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-3">
          <DemoBox label="showArrows=false, showPagination=false" data-testid="demo-carousel-hidden-controls">
            <D1Carousel
              :list="threeSlides"
              :show-arrows="false"
              :show-pagination="false"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="hideDisabledArrows=true" data-testid="demo-carousel-hide-disabled">
            <D1Carousel
              :list="threeSlides"
              hide-disabled-arrows
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="hideArrowsIfFit=true (1 slide)" data-testid="demo-carousel-single-fit">
            <D1Carousel
              :list="singleSlide"
              hide-arrows-if-fit
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
      </D1Group>

      <!-- 4. Pagination types -->
      <D1Group label="Pagination Types (carouselPaginationAttrs)">
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="type in paginationTypes"
            :key="type"
            :label="`type='${type}'`"
            :data-testid="`demo-carousel-pag-type-${type}`"
          >
            <D1Carousel
              :list="basicSlides"
              :carousel-pagination-attrs="{ type }"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="dynamic (10 slides)" data-testid="demo-carousel-pag-dynamic">
            <D1Carousel
              :list="tenSlides"
              :carousel-pagination-attrs="{ dynamic: true, visible: 5 }"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
      </D1Group>

      <!-- 5. Snap, Align, Bleed & Smooth -->
      <D1Group label="Snap Modes, Alignment, Bleed & Smooth">
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="snapMode in snapModes"
            :key="snapMode"
            :label="`snap='${snapMode}'`"
            :data-testid="`demo-carousel-snap-${snapMode}`"
          >
            <D1Carousel :list="threeSlides" :snap="snapMode" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-4">
          <DemoBox
            v-for="snapAlign in snapAlignModes"
            :key="snapAlign"
            :label="`snapAlign='${snapAlign}'`"
          >
            <D1Carousel :list="threeSlides" :snap-align="snapAlign" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-4">
          <DemoBox
            v-for="alignMode in alignModes"
            :key="alignMode"
            :label="`align='${alignMode}'`"
            :data-testid="`demo-carousel-align-${alignMode}`"
          >
            <D1Carousel :align="alignMode" arrows-position="outside" :show-pagination="false">
              <div
                v-for="(heightValue, index) in alignHeights"
                :key="index"
                class="demo-carousel-page__align-slide"
                :style="{ minHeight: `${heightValue}px` }"
              >
                Slide {{ index + 1 }} ({{ heightValue }}px)
              </div>
            </D1Carousel>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="bleed=true, snapStop='always'" data-testid="demo-carousel-bleed">
            <D1Carousel :list="threeSlides" bleed snap-stop="always" class="demo-carousel-page__compact"/>
          </DemoBox>
          <DemoBox label="smooth=false (instant jump)" data-testid="demo-carousel-instant">
            <D1Carousel :list="threeSlides" :smooth="false" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 6. Vertical orientation -->
      <D1Group label="Vertical Orientation">
        <div class="demo-carousel-page__vertical-wrap" data-testid="demo-carousel-vertical">
          <D1Carousel
            v-model:selected="selectedVertical"
            :list="basicSlides"
            vertical
            pagination-position="inside"
          />
        </div>
        <DemoValue label="Vertical Selected" :value="selectedVertical"/>
      </D1Group>

      <!-- 7. Loop & Autoplay -->
      <D1Group label="Loop & Autoplay">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-autoplay">
          <D1Carousel
            v-model:selected="selectedAutoplay"
            :list="basicSlides"
            :autoplay="autoplayEnabled ? 1200 : false"
            :autoplay-direction="autoplayDirection"
            :pause-on-hover="pauseOnHover"
            :pause-on-focus="pauseOnFocus"
            :pause-on-interaction="pauseOnInteraction"
            loop
            show-autoplay-control
            @autoplay-change="handleAutoplayChange"
          />
        </div>
        <DemoFlex>
          <D1Button
            :label="autoplayEnabled ? 'Disable Autoplay Prop' : 'Enable Autoplay (1200ms)'"
            size="sm"
            data-testid="demo-autoplay-toggle-prop"
            @click="autoplayEnabled = !autoplayEnabled"
          />
          <D1Button
            :label="`Direction: ${autoplayDirection}`"
            size="sm"
            secondary
            data-testid="demo-autoplay-direction"
            @click="autoplayDirection = autoplayDirection === 'next' ? 'previous' : 'next'"
          />
          <D1Button
            :label="`pauseOnHover: ${pauseOnHover}`"
            size="sm"
            outline
            @click="pauseOnHover = !pauseOnHover"
          />
          <D1Button
            :label="`pauseOnFocus: ${pauseOnFocus}`"
            size="sm"
            outline
            @click="pauseOnFocus = !pauseOnFocus"
          />
          <D1Button
            :label="`pauseOnInteraction: ${pauseOnInteraction}`"
            size="sm"
            outline
            @click="pauseOnInteraction = !pauseOnInteraction"
          />
          <DemoValue label="Playing" :value="String(autoplayPlayingState)" data-testid="demo-autoplay-playing"/>
          <DemoValue label="Slide" :value="selectedAutoplay"/>
        </DemoFlex>
      </D1Group>

      <!-- 8. Drag & Wheel -->
      <D1Group label="Desktop Drag & Mouse Wheel">
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="drag=true (mouse drag)" data-testid="demo-carousel-drag">
            <D1Carousel v-model:selected="selectedDrag" :list="basicSlides" drag class="demo-carousel-page__compact"/>
            <DemoValue label="Drag Selected" :value="selectedDrag"/>
          </DemoBox>
          <DemoBox label="wheel=true (snap='proximity')" data-testid="demo-carousel-wheel">
            <D1Carousel v-model:selected="selectedWheel" :list="basicSlides" wheel snap="proximity" class="demo-carousel-page__compact"/>
            <DemoValue label="Wheel Selected" :value="selectedWheel"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 9. Custom Slots & Icons -->
      <D1Group label="Custom Slots (#previous, #next, #autoplay, #pagination) & Icons">
        <div data-testid="demo-carousel-custom-slots">
          <D1Carousel
            :list="threeSlides"
            arrows-position="bottom"
            :autoplay="5000"
            loop
            class="demo-carousel-page__compact"
          >
            <template #previous="{ disabled, onClick }">
              <D1Button label="Prev Slide" size="sm" outline :disabled="disabled" data-testid="demo-slot-prev" @click="onClick"/>
            </template>
            <template #next="{ disabled, onClick }">
              <D1Button label="Next Slide" size="sm" outline :disabled="disabled" data-testid="demo-slot-next" @click="onClick"/>
            </template>
            <template #autoplay="{ playing, onClick }">
              <D1Button :label="playing ? 'Stop Auto' : 'Start Auto'" size="sm" secondary data-testid="demo-slot-autoplay" @click="onClick"/>
            </template>
            <template #pagination="{ selected, count, set }">
              <DemoFlex>
                <span data-testid="demo-slot-pagination-label">{{ selected }} / {{ count }}</span>
                <D1Button
                  v-for="page in count"
                  :key="page"
                  :label="String(page)"
                  size="sm"
                  :secondary="selected !== page"
                  @click="set(page)"
                />
              </DemoFlex>
            </template>
          </D1Carousel>
        </div>
      </D1Group>

      <!-- 10. Expose API & Event Log -->
      <D1Group label="Imperative Expose API & Live Event Log">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-expose">
          <D1Carousel
            ref="exposeReference"
            v-model:selected="selectedExpose"
            :list="basicSlides"
            :autoplay="4000"
            loop
            @change="handleChange"
            @reach-start="appendLog('reachStart', {})"
            @reach-end="appendLog('reachEnd', {})"
            @autoplay-change="handleAutoplayChange"
            @click-lite="handleClickLite"
          />
        </div>
        <DemoFlex>
          <D1Button label="prev()" size="sm" secondary data-testid="demo-expose-prev" @click="callExpose(() => exposeReference?.previous())"/>
          <D1Button label="next()" size="sm" secondary data-testid="demo-expose-next" @click="callExpose(() => exposeReference?.next())"/>
          <D1Button label="first()" size="sm" secondary data-testid="demo-expose-first" @click="callExpose(() => exposeReference?.first())"/>
          <D1Button label="last()" size="sm" secondary data-testid="demo-expose-last" @click="callExpose(() => exposeReference?.last())"/>
          <D1Button label="set(3)" size="sm" secondary data-testid="demo-expose-set3" @click="callExpose(() => exposeReference?.set(3))"/>
          <D1Button label="play()" size="sm" outline data-testid="demo-expose-play" @click="callExpose(() => exposeReference?.play())"/>
          <D1Button label="pause()" size="sm" outline data-testid="demo-expose-pause" @click="callExpose(() => exposeReference?.pause())"/>
          <D1Button label="toggleAutoplay()" size="sm" outline data-testid="demo-expose-toggle" @click="callExpose(() => exposeReference?.toggleAutoplay())"/>
          <D1Button label="update()" size="sm" outline @click="callExpose(() => exposeReference?.update())"/>
          <D1Button label="readStatus()" size="sm" data-testid="demo-expose-read" @click="readExposeStatus"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Expose Status" :value="exposeStatus" data-testid="demo-expose-status"/>
          <DemoValue label="Last Event" :value="eventName" data-testid="demo-event-name"/>
          <D1Button label="Clear Log" size="sm" outline @click="clearLog"/>
        </DemoFlex>
        <div class="demo-carousel-page__log" data-testid="demo-event-log">
          <div v-if="eventLog.length === 0">{{ lastEventPayload }}</div>
          <div v-for="(entry, index) in eventLog" :key="index">{{ entry }}</div>
        </div>
      </D1Group>

      <!-- 11. Accessibility, hideUnselected & control=false -->
      <D1Group label="Accessibility, hideUnselected & control=false">
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="hideUnselected + nested button" data-testid="demo-carousel-hide-unselected">
            <D1Carousel
              :hide-unselected="hideUnselected"
              tag="section"
              aria-label="Accessible promo carousel"
              text-previous="Go backward"
              text-next="Go forward"
            >
              <D1CarouselItem :slide="1" :total="2" selected :hide-unselected="hideUnselected">
                <div class="demo-carousel-page__card demo-carousel-page__card--blue">
                  <strong>Visible slide 1</strong>
                  <D1Button label="Action 1" size="sm" secondary @click="nestedActionCount++"/>
                </div>
              </D1CarouselItem>
              <D1CarouselItem :slide="2" :total="2" :hide-unselected="hideUnselected">
                <div class="demo-carousel-page__card demo-carousel-page__card--teal">
                  <strong>Slide 2 (inert when hidden)</strong>
                  <D1Button label="Action 2" size="sm" secondary data-testid="demo-nested-hidden-btn" @click="nestedActionCount++"/>
                </div>
              </D1CarouselItem>
            </D1Carousel>
            <DemoFlex>
              <D1Button
                :label="`hideUnselected: ${hideUnselected}`"
                size="sm"
                outline
                @click="hideUnselected = !hideUnselected"
              />
              <DemoValue label="Nested Clicks" :value="nestedActionCount"/>
            </DemoFlex>
          </DemoBox>

          <DemoBox label="control=false (keyboard disabled)" data-testid="demo-carousel-no-control">
            <D1Carousel :list="threeSlides" :control="false" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 12. Palette, Dark Mode & RTL -->
      <D1Group label="D1 Palette, Dark Mode & RTL">
        <DemoFlex>
          <D1Button
            v-for="palette in paletteList"
            :key="palette"
            :label="palette"
            size="sm"
            :secondary="activePalette !== palette"
            @click="activePalette = palette"
          />
        </DemoFlex>
        <div class="demo-carousel-page__grid-2">
          <div class="d1-dark demo-carousel-page__dark" data-testid="demo-carousel-dark">
            <div class="demo-carousel-page__theme-label">Dark Mode (.d1-dark) — palette={{ activePalette }}</div>
            <D1Carousel
              v-model:selected="selectedDark"
              :list="basicSlides"
              :palette="activePalette"
              class="demo-carousel-page__compact"
            />
          </div>
          <div dir="rtl" class="demo-carousel-page__rtl" data-testid="demo-carousel-rtl">
            <div class="demo-carousel-page__theme-label">RTL (dir="rtl") — palette={{ activePalette }}</div>
            <D1Carousel
              v-model:selected="selectedRtl"
              :list="basicSlides"
              :palette="activePalette"
              class="demo-carousel-page__compact"
            />
          </div>
        </div>
      </D1Group>

      <!-- 13. Boundaries, Security & Lifecycle -->
      <D1Group label="Boundaries, Security (XSS / Unicode) & Lifecycle">
        <div class="demo-carousel-page__grid-3">
          <DemoBox label="Empty list ([])" data-testid="demo-carousel-empty">
            <D1Carousel :list="emptySlides"/>
          </DemoBox>
          <DemoBox label="12 slides" data-testid="demo-carousel-twelve">
            <D1Carousel :list="twelveSlides" :carousel-pagination-attrs="{ dynamic: true, visible: 5 }" class="demo-carousel-page__compact"/>
          </DemoBox>
          <DemoBox label="Unicode, long unbroken & XSS" data-testid="demo-carousel-security">
            <D1Carousel :show-pagination="false">
              <div class="demo-carousel-page__text-slide">
                <strong>{{ xssPayload }}</strong>
                <p>Tiếng Việt: Chào mừng bạn! Привет мир! 🚀🎉</p>
                <p class="demo-carousel-page__unbroken">{{ longUnbroken }}</p>
              </div>
              <div class="demo-carousel-page__text-slide">
                <p>Second boundary slide with multiline content.<br/>Line 2.<br/>Line 3.</p>
              </div>
            </D1Carousel>
          </DemoBox>
        </div>
        <DemoFlex>
          <D1Button
            :label="isMountedLifecycle ? 'Unmount Carousel' : 'Mount Carousel'"
            size="sm"
            secondary
            data-testid="demo-lifecycle-toggle"
            @click="isMountedLifecycle = !isMountedLifecycle"
          />
          <DemoValue label="Mounted" :value="String(isMountedLifecycle)"/>
        </DemoFlex>
        <div v-if="isMountedLifecycle" data-testid="demo-carousel-lifecycle">
          <D1Carousel :list="threeSlides" :autoplay="3000" loop drag class="demo-carousel-page__compact"/>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-carousel-page {
  &__banner {
    width: 100%;
    max-width: 1080px;

    .d1-carousel__track {
      height: 380px;
      border-radius: 12px;
    }
  }

  &__compact {
    .d1-carousel__track {
      height: 220px;
      border-radius: 10px;
    }
  }

  &__vertical-wrap {
    width: 100%;
    max-width: 760px;
    height: 380px;
  }

  &__half {
    flex: 1 1 320px;
    min-width: 0;
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 160px;
    padding: 20px;
    border-radius: 10px;
    color: #ffffff;
    text-align: center;

    &--blue {
      background: #2563eb;
    }

    &--teal {
      background: #0f766e;
    }

    &--violet {
      background: #7c3aed;
    }

    &--surface {
      background: #334155;
    }
  }

  &__align-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    background: #1e40af;
    color: #ffffff;
    font-weight: 600;
  }

  &__text-slide {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    padding: 12px 52px;
    border-radius: 10px;
    background: rgba(148, 163, 184, 0.16);
    word-break: break-word;
  }

  &__unbroken {
    overflow-wrap: anywhere;
  }

  &__dark {
    padding: 16px;
    border-radius: 12px;
    background: #0f172a;
    color: #f8fafc;
  }

  &__rtl {
    padding: 16px;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.3);
  }

  &__theme-label {
    margin-bottom: 10px;
    font-size: 13px;
    font-weight: 600;
  }

  &__log {
    max-height: 160px;
    overflow-y: auto;
    padding: 10px 12px;
    border-radius: 8px;
    background: rgba(15, 23, 42, 0.06);
    font-family: monospace;
    font-size: 12px;
    line-height: 1.5;
  }
}
</style>
