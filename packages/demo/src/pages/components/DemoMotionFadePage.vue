<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import type {
  MotionFadeExpose,
  MotionFadeSelectedValue
} from '@dxtmisha/constructor/MotionFade'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

interface DemoDynamicSlide {
  key: string
  label: string
}

const { eventName, onEvent } = useDemoEvent()
const eventHistory = ref<string[]>([])

const recordEvent = (name: string, value: MotionFadeSelectedValue): void => {
  onEvent(name, value)
  eventHistory.value = [
    ...eventHistory.value.slice(-11),
    `${name}:${String(value)}`
  ]
}

const slides = [
  { value: 'slide1', label: 'Slide 1' },
  { value: 'slide2', label: 'Slide 2' },
  { value: 'slide3', label: 'Slide 3' }
] as const

const sizeSlides = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' }
] as const

const selectedBasic = ref<string>('slide1')

const selectedSize = ref<string>('small')
const animationSize = ref<boolean>(true)
const slowMotion = ref<boolean>(false)
const motionStyle = computed<Record<string, string> | undefined>(() => slowMotion.value
  ? {
      '--d1-motionFade-duration-exit': '900ms',
      '--d1-motionFade-duration-enter': '2100ms'
    }
  : undefined)

const exposeReference = ref<MotionFadeExpose>()
const selectedExpose = ref<MotionFadeSelectedValue>('small')

const selectedModel = ref<MotionFadeSelectedValue>('slide1')
const selectedModelSelected = ref<MotionFadeSelectedValue>('slide1')

const selectedInDom = ref<string>('slide1')

const selectedFocus = ref<string>('slide1')

const selectedEvents = ref<string>('slide1')

const selectedRapid = ref<string>('slide1')
const rapidTimers: number[] = []

const stopRapid = (): void => {
  rapidTimers.splice(0).forEach(timer => window.clearTimeout(timer))
}

const playRapid = (delay: number): void => {
  stopRapid()
  selectedRapid.value = 'slide2'
  rapidTimers.push(window.setTimeout(() => {
    selectedRapid.value = 'slide3'
  }, delay))
}

const resetRapid = (): void => {
  stopRapid()
  selectedRapid.value = 'slide1'
}

const initialDynamicSlides: DemoDynamicSlide[] = [
  { key: 'alpha', label: 'Alpha' },
  { key: 'beta', label: 'Beta' }
]
const dynamicSlides = ref<DemoDynamicSlide[]>([...initialDynamicSlides])
const selectedDynamic = ref<MotionFadeSelectedValue>('alpha')

const addDynamicSlide = (): void => {
  const number = dynamicSlides.value.length + 1
  const key = `step-${number}`

  dynamicSlides.value = [...dynamicSlides.value, { key, label: `Step ${number}` }]
  selectedDynamic.value = key
}

const resetDynamicSlides = (): void => {
  dynamicSlides.value = [...initialDynamicSlides]
  selectedDynamic.value = 'alpha'
}

const selectedBoundary = ref<MotionFadeSelectedValue>('long')
const selectedNested = ref<string>('slide1')
const selectedNestedInner = ref<string>('slide1')
const selectedRtl = ref<string>('slide1')

const isMounted = ref<boolean>(true)
const selectedLifecycle = ref<string>('slide1')

onBeforeUnmount(stopRapid)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Motion Fade">
    <D1Section class="demo-motion-fade-page" description="A component for switching slides with the Material 'fade through' animation: the outgoing slide fades out, then the new one fades in, without movement or scaling.">
      <D1Group label="Focus">
        <p>The focused button inside a slide switches it: the focus moves to the first available element of the new slide.</p>
        <D1MotionFade data-testid="focus" :selected="selectedFocus" animation-size>
          <template #slide1>
            <DemoFlex>
              <button type="button" data-testid="focus-next" @click="selectedFocus = 'slide2'">Next</button>
            </DemoFlex>
          </template>
          <template #slide2>
            <DemoFlex>
              <button type="button" disabled>Disabled</button>
              <button type="button" data-testid="focus-back" @click="selectedFocus = 'slide1'">Back</button>
              <button type="button" data-testid="focus-cancel" @click="selectedFocus = 'slide3'">Text only</button>
            </DemoFlex>
          </template>
          <template #slide3>
            <p>Text without focusable elements. <span>Use the button below.</span></p>
          </template>
        </D1MotionFade>
        <DemoFlex>
          <D1Button label="Reset" size="sm" outline @click="selectedFocus = 'slide1'"/>
        </DemoFlex>
      </D1Group>
      <D1Group label="Default">
        <DemoFlex>
          <D1Button
            v-for="slide in slides"
            :key="slide.value"
            :label="slide.label"
            :primary="selectedBasic === slide.value"
            :outline="selectedBasic !== slide.value"
            size="sm"
            @click="selectedBasic = slide.value"
          />
        </DemoFlex>
        <D1MotionFade data-testid="basic" :selected="selectedBasic">
          <template #slide1>
            <p>Slide 1: the first view.</p>
          </template>
          <template #slide2>
            <p>Slide 2: the second view.</p>
          </template>
          <template #slide3>
            <p>Slide 3: the third view.</p>
          </template>
        </D1MotionFade>
        <DemoValue :value="selectedBasic"/>
      </D1Group>

      <D1Group label="Size animation (animationSize)">
        <DemoFlex>
          <D1Button
            v-for="slide in sizeSlides"
            :key="slide.value"
            :label="slide.label"
            :primary="selectedSize === slide.value"
            :outline="selectedSize !== slide.value"
            size="sm"
            @click="selectedSize = slide.value"
          />
          <D1Button
            :label="animationSize ? 'animationSize: on' : 'animationSize: off'"
            :aria-pressed="animationSize"
            size="sm"
            secondary
            @click="animationSize = !animationSize"
          />
          <D1Button
            :label="slowMotion ? 'Slow x10: on' : 'Slow x10: off'"
            :aria-pressed="slowMotion"
            size="sm"
            secondary
            @click="slowMotion = !slowMotion"
          />
        </DemoFlex>
        <DemoFlex align="start">
          <D1MotionFade
            data-testid="size"
            :selected="selectedSize"
            :animation-size="animationSize"
            :style="motionStyle"
          >
            <template #small>
              <DemoBox size="sm">Small</DemoBox>
            </template>
            <template #medium>
              <DemoBox size="md">
                <p>Medium content.</p>
                <p>Two lines.</p>
              </DemoBox>
            </template>
            <template #large>
              <DemoBox size="lg">
                <p>Large content with much more text.</p>
                <p>Second line.</p>
                <p>Third line.</p>
                <p>Fourth line.</p>
              </DemoBox>
            </template>
          </D1MotionFade>
          <DemoBox data-testid="size-right" size="sm">Right neighbor</DemoBox>
        </DemoFlex>
        <DemoBox data-testid="size-below" size="sm">Neighbor below</DemoBox>
      </D1Group>

      <D1Group label="Exposed methods (to, next, back) with animationSize">
        <DemoFlex>
          <D1Button label="back()" secondary size="sm" @click="exposeReference?.back()"/>
          <D1Button label="next()" primary size="sm" @click="exposeReference?.next()"/>
          <D1Button label="to('small')" outline size="sm" @click="exposeReference?.to('small')"/>
          <D1Button label="to('large')" outline size="sm" @click="exposeReference?.to('large')"/>
        </DemoFlex>
        <D1MotionFade
          ref="exposeReference"
          data-testid="expose"
          selected="small"
          animation-size
          @update:selected="value => selectedExpose = value"
        >
          <template #small>
            <p>Small content.</p>
          </template>
          <template #large>
            <div>
              <p>Large content.</p>
              <p>Second line.</p>
              <p>Third line.</p>
              <p>Fourth line.</p>
            </div>
          </template>
        </D1MotionFade>
        <DemoValue label="Active" :value="selectedExpose"/>
      </D1Group>

      <D1Group label="Two-way binding (v-model)">
        <DemoFlex>
          <D1Button label="Set slide2" size="sm" @click="selectedModel = 'slide2'"/>
          <D1Button label="Set slide1" size="sm" outline @click="selectedModel = 'slide1'"/>
          <D1Button label="Set undefined" size="sm" outline @click="selectedModel = undefined"/>
          <D1Button label="Set model slide3" size="sm" secondary @click="selectedModelSelected = 'slide3'"/>
          <D1Button label="Set model slide1" size="sm" secondary outline @click="selectedModelSelected = 'slide1'"/>
        </DemoFlex>
        <D1MotionFade v-model:selected="selectedModel" data-testid="model">
          <template #slide1>
            <p>v-model:selected, slide 1</p>
          </template>
          <template #slide2>
            <p>v-model:selected, slide 2</p>
          </template>
        </D1MotionFade>
        <DemoValue label="v-model:selected" :value="selectedModel"/>
        <D1MotionFade v-model:model-selected="selectedModelSelected" data-testid="model-selected">
          <template #slide1>
            <p>v-model:model-selected, slide 1</p>
          </template>
          <template #slide3>
            <p>v-model:model-selected, slide 3</p>
          </template>
        </D1MotionFade>
        <DemoValue label="v-model:model-selected" :value="selectedModelSelected"/>
      </D1Group>

      <D1Group label="DOM retention (inDom, inDomSlide)">
        <DemoFlex>
          <D1Button
            v-for="slide in slides"
            :key="slide.value"
            :label="slide.label"
            :primary="selectedInDom === slide.value"
            :outline="selectedInDom !== slide.value"
            size="sm"
            @click="selectedInDom = slide.value"
          />
        </DemoFlex>
        <D1MotionFade data-testid="in-dom" :selected="selectedInDom" in-dom>
          <template #slide1>
            <p>inDom: slide 1 <input aria-label="Kept value of slide 1"></p>
          </template>
          <template #slide2>
            <p>inDom: slide 2</p>
          </template>
          <template #slide3>
            <p>inDom: slide 3</p>
          </template>
        </D1MotionFade>
        <D1MotionFade data-testid="in-dom-slide" :selected="selectedInDom" :in-dom-slide="['slide3']">
          <template #slide1>
            <p>inDomSlide: slide 1</p>
          </template>
          <template #slide2>
            <p>inDomSlide: slide 2</p>
          </template>
          <template #slide3>
            <p>inDomSlide: slide 3 (always in DOM)</p>
          </template>
        </D1MotionFade>
      </D1Group>

      <D1Group label="Events">
        <DemoFlex>
          <D1Button
            v-for="slide in slides"
            :key="slide.value"
            :label="slide.label"
            :primary="selectedEvents === slide.value"
            :outline="selectedEvents !== slide.value"
            size="sm"
            @click="selectedEvents = slide.value"
          />
          <D1Button label="Clear log" size="sm" secondary @click="eventHistory = []"/>
        </DemoFlex>
        <D1MotionFade
          data-testid="events"
          :selected="selectedEvents"
          @start="value => recordEvent('start', value)"
          @end="value => recordEvent('end', value)"
          @update:selected="value => recordEvent('update:selected', value)"
          @update:model-selected="value => recordEvent('update:modelSelected', value)"
        >
          <template #slide1>
            <p>Events slide 1</p>
          </template>
          <template #slide2>
            <p>Events slide 2</p>
          </template>
          <template #slide3>
            <p>Events slide 3</p>
          </template>
        </D1MotionFade>
        <DemoValue :value="eventName"/>
        <DemoValue label="History" :value="eventHistory.join(' | ')"/>
      </D1Group>

      <D1Group label="Interrupted transition">
        <DemoFlex>
          <D1Button label="slide2, then slide3 in 40 ms" size="sm" @click="playRapid(40)"/>
          <D1Button label="slide2, then slide3 in 180 ms" size="sm" outline @click="playRapid(180)"/>
          <D1Button label="Reset" size="sm" secondary @click="resetRapid"/>
        </DemoFlex>
        <D1MotionFade data-testid="rapid" :selected="selectedRapid" animation-size>
          <template #slide1>
            <p>Rapid slide 1</p>
          </template>
          <template #slide2>
            <div>
              <p>Rapid slide 2</p>
              <p>Taller content.</p>
            </div>
          </template>
          <template #slide3>
            <p>Rapid slide 3</p>
          </template>
        </D1MotionFade>
        <DemoValue :value="selectedRapid"/>
      </D1Group>

      <D1Group label="Dynamic slots">
        <DemoFlex>
          <D1Button label="Add slide" size="sm" @click="addDynamicSlide"/>
          <D1Button label="Reset slides" size="sm" outline @click="resetDynamicSlides"/>
          <D1Button
            v-for="slide in dynamicSlides"
            :key="slide.key"
            :label="slide.label"
            :primary="selectedDynamic === slide.key"
            :outline="selectedDynamic !== slide.key"
            size="sm"
            @click="selectedDynamic = slide.key"
          />
        </DemoFlex>
        <D1MotionFade v-model:selected="selectedDynamic" data-testid="dynamic">
          <template
            v-for="slide in dynamicSlides"
            :key="slide.key"
            #[slide.key]
          >
            <p>Dynamic slide {{ slide.label }}</p>
          </template>
        </D1MotionFade>
        <DemoValue label="Selected" :value="selectedDynamic"/>
      </D1Group>

      <D1Group label="Boundary cases">
        <DemoFlex>
          <D1Button label="Long text" size="sm" outline @click="selectedBoundary = 'long'"/>
          <D1Button label="Empty slide" size="sm" outline @click="selectedBoundary = 'empty'"/>
          <D1Button label="Unicode" size="sm" outline @click="selectedBoundary = 'unicode'"/>
          <D1Button label="Missing key" size="sm" outline @click="selectedBoundary = 'missing'"/>
          <D1Button label="Empty string" size="sm" outline @click="selectedBoundary = ''"/>
        </DemoFlex>
        <D1MotionFade data-testid="boundary" :selected="selectedBoundary" animation-size>
          <template #long>
            <div>
              <p>Very long multi-sentence slide content that wraps inside the container without breaking the layout bounds of the page.</p>
              <p>SuperLongUnbrokenMotionFadeContentTokenWithoutSpacesOrHyphens1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz</p>
            </div>
          </template>
          <template #empty/>
          <template #unicode>
            <p>Café • Tiếng Việt • Кириллица 🚀 &lt;script&gt;alert('xss')&lt;/script&gt;</p>
          </template>
        </D1MotionFade>
        <DemoValue label="Selected" :value="selectedBoundary"/>
        <D1MotionFade data-testid="no-slots"/>
      </D1Group>

      <D1Group label="Nested and RTL">
        <DemoFlex>
          <D1Button label="Outer 1" size="sm" outline @click="selectedNested = 'slide1'"/>
          <D1Button label="Outer 2" size="sm" outline @click="selectedNested = 'slide2'"/>
          <D1Button label="Inner 1" size="sm" secondary outline @click="selectedNestedInner = 'slide1'"/>
          <D1Button label="Inner 2" size="sm" secondary outline @click="selectedNestedInner = 'slide2'"/>
        </DemoFlex>
        <D1MotionFade data-testid="nested" :selected="selectedNested">
          <template #slide1>
            <D1MotionFade data-testid="nested-inner" :selected="selectedNestedInner">
              <template #slide1>
                <p>Inner slide 1 inside outer 1</p>
              </template>
              <template #slide2>
                <p>Inner slide 2 inside outer 1</p>
              </template>
            </D1MotionFade>
          </template>
          <template #slide2>
            <p>Outer slide 2</p>
          </template>
        </D1MotionFade>
        <DemoBox dir="rtl">
          <DemoFlex>
            <D1Button label="RTL 1" size="sm" outline @click="selectedRtl = 'slide1'"/>
            <D1Button label="RTL 2" size="sm" outline @click="selectedRtl = 'slide2'"/>
          </DemoFlex>
          <D1MotionFade data-testid="rtl" :selected="selectedRtl" animation-size>
            <template #slide1>
              <p>RTL slide 1</p>
            </template>
            <template #slide2>
              <p>RTL slide 2 with a longer text to change the height of the container.</p>
            </template>
          </D1MotionFade>
        </DemoBox>
      </D1Group>

      <D1Group label="Accessibility and lifecycle">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount' : 'Mount'"
            size="sm"
            secondary
            @click="isMounted = !isMounted"
          />
          <D1Button label="Slide 1" size="sm" outline @click="selectedLifecycle = 'slide1'"/>
          <D1Button label="Slide 2" size="sm" outline @click="selectedLifecycle = 'slide2'"/>
        </DemoFlex>
        <D1MotionFade
          v-if="isMounted"
          data-testid="lifecycle"
          :selected="selectedLifecycle"
          animation-size
          role="region"
          aria-live="polite"
          aria-label="Motion Fade content"
        >
          <template #slide1>
            <p>Focusable content: <button type="button">Action of slide 1</button></p>
          </template>
          <template #slide2>
            <p>Focusable content: <button type="button">Action of slide 2</button></p>
          </template>
        </D1MotionFade>
        <DemoValue label="Mounted" :value="isMounted"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
