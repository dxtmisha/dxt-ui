import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MotionFade from './D1MotionFade.vue'
import { MotionFadeWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { MotionFadeExpose as MotionFadeExposeType, MotionFadeSelectedValue } from '@dxtmisha/constructor/MotionFade'
import { expect, userEvent, waitFor, fireEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MotionFade',
  component: D1MotionFade,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MotionFadeWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MotionFadeWikiStorybook.getWiki(),
  args: MotionFadeWikiStorybook.getValues()
} satisfies Meta<typeof D1MotionFade>

export default meta

type Story = StoryObj<typeof meta>

export const MotionFade: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionFade },
    setup: () => ({ args }),
    template: `
      <D1MotionFade v-bind="args">
      <template #slide1>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </template>
      <template #slide2>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
        </div>
      </template>
    </D1MotionFade>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-motionFade__slide--active')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MotionFadeAnimationSize: Story = {
  name: 'Плавное изменение размера',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('short')

      return {
        selected
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-size-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-size-long" @click="selected = 'long'">long</button>
          </div>

          <D1MotionFade :selected="selected" animation-size>
            <template #short>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Short content
              </div>
            </template>
            <template #long>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Long content.<br>Second line.<br>Third line.<br>Fourth line.<br>Fifth line.
              </div>
            </template>
          </D1MotionFade>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            Neighboring element
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')

    await expect(component).toHaveClass('d1-motionFade--size')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-size-long')!)
    await waitFor(async () => {
      await expect(component?.querySelector('[data-key="long"]')).toHaveClass('d1-motionFade__slide--active')
    })
  }
}
export const MotionFadeVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-model-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-model-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-model-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-model-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <D1MotionFade v-model:selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    const value = canvasElement.querySelector<HTMLElement>('.test-model-value')

    await expect(value).toHaveTextContent('Current value: slide1')
    await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionFade__slide--active')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-model-slide2')!)
    await waitFor(async () => {
      await expect(value).toHaveTextContent('Current value: slide2')
      await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionFade__slide--active')
    })
  }
}
export const MotionFadeEvents: Story = {
  name: 'События перехода',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')
      const eventHistory: Ref<string[]> = ref([])

      const onStart = (value: MotionFadeSelectedValue): void => {
        eventHistory.value.push('start:' + String(value))
      }

      const onEnd = (value: MotionFadeSelectedValue): void => {
        eventHistory.value.push('end:' + String(value))
      }

      return {
        selected,
        eventHistory,
        onStart,
        onEnd
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button test-events-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-events-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-events-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-events-log">
            {{ eventHistory.join(' | ') || 'No events yet' }}
          </div>

          <D1MotionFade :selected="selected" @start="onStart" @end="onEnd">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    const eventLog = canvasElement.querySelector<HTMLElement>('.test-events-log')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-events-slide2')!)
    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('start:slide2')
    })

    // jsdom does not run CSS animations, so the end of the animation is reported manually
    if (navigator.userAgent.includes('jsdom')) {
      await fireEvent.animationEnd(component!.querySelector('.d1-motionFade__slide--active')!)
    }

    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('end:slide2')
    }, { timeout: 2500 })
  }
}
export const MotionFadeExpose: Story = {
  name: 'Программное управление (expose)',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const motionFadeReference: Ref<MotionFadeExposeType | undefined> = ref()
      const currentSlide: Ref<MotionFadeSelectedValue> = ref('slide1')

      const onUpdateSelected = (value: MotionFadeSelectedValue): void => {
        currentSlide.value = value
      }

      return {
        motionFadeReference,
        currentSlide,
        onUpdateSelected
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionFadeReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionFadeReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionFadeReference?.to('slide2')">to('slide2')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <D1MotionFade ref="motionFadeReference" selected="slide1" @update:selected="onUpdateSelected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const current = canvasElement.querySelector<HTMLElement>('.test-expose-current')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-back')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide3')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-next')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide1')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-to')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide2')
    })
  }
}
export const MotionFadeSlots: Story = {
  name: 'Динамические слоты слайдов',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('overview')

      return {
        selected
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
          </div>

          <D1MotionFade :selected="selected">
            <template #overview>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-overview">
                Overview slot content
              </div>
            </template>
            <template #details>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-details">
                Details slot content
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.test-slot-content-overview')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-slot-content-details')).toBeNull()

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-slot-details')!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.test-slot-content-details')).toHaveTextContent('Details slot content')
    })
  }
}
export const MotionFadeTestDom: Story = {
  name: 'Тест: Удержание в DOM и уходящий слайд',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dom-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-dom-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-dom-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <div class="test-dom-lazy">
            <D1MotionFade :selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-all">
            <D1MotionFade :selected="selected" in-dom>
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-list">
            <D1MotionFade :selected="selected" :in-dom-slide="['slide3']">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const lazy = canvasElement.querySelector<HTMLElement>('.test-dom-lazy')
    const all = canvasElement.querySelector<HTMLElement>('.test-dom-all')
    const list = canvasElement.querySelector<HTMLElement>('.test-dom-list')

    await expect(lazy?.querySelectorAll('[data-key]').length).toBe(1)
    await expect(all?.querySelectorAll('[data-key]').length).toBe(3)
    await expect(list?.querySelectorAll('[data-key]').length).toBe(2)

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dom-slide2')!)
    await waitFor(async () => {
      const outgoing = lazy?.querySelector('[data-key="slide1"]')

      await expect(outgoing).toHaveClass('d1-motionFade__slide--previous')
      await expect(outgoing).toHaveAttribute('aria-hidden', 'true')
      await expect(outgoing).toHaveAttribute('inert')
    })
  }
}
// :story-items [!] System label / Системная метка
