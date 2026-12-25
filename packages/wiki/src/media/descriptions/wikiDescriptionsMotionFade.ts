import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MotionFade component
 *
 * Описания компонента MotionFade
 */
export const wikiDescriptionsMotionFade: StorybookComponentsDescriptionItem = {
  name: 'MotionFade',
  description: {
    en: 'A component for switching slides with the Material Design "fade through" animation: the outgoing slide fades out, then the new one fades in, without movement or scaling. The size can change smoothly and slides are mounted lazily.',
    ru: 'Компонент для переключения слайдов с анимацией Material Design "fade through": уходящий слайд гаснет, затем проявляется новый, без смещения и масштабирования. Размер может меняться плавно, слайды монтируются лениво.'
  },
  possibilities: {
    en: [
      '"fade through" transition without movement or scaling',
      'smooth height and width animation between slides (`animationSize`)',
      'lazy slide rendering with full (`inDom`) or selective (`inDomSlide`) DOM retention',
      'two-way state synchronization via `v-model:selected` and `v-model:modelSelected`',
      'transition events (`start`, `end`, `update:selected`, `update:modelSelected`)',
      'programmatic navigation via exposed methods (`to`, `next`, `back`)',
      'dynamic named slide slots matching each slide identifier'
    ],
    ru: [
      'переход "fade through" без смещения и масштабирования',
      'плавная анимация высоты и ширины между слайдами (`animationSize`)',
      'ленивый рендеринг слайдов с полным (`inDom`) или выборочным (`inDomSlide`) удержанием в DOM',
      'двусторонняя синхронизация состояния через `v-model:selected` и `v-model:modelSelected`',
      'события перехода (`start`, `end`, `update:selected`, `update:modelSelected`)',
      'программная навигация через экспортируемые методы (`to`, `next`, `back`)',
      'динамические именованные слоты, соответствующие идентификаторам слайдов'
    ]
  },
  render: `
    <DesignComponent v-bind="args">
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
    </DesignComponent>
  `,
  play: `
    const component = canvasElement.querySelector<HTMLElement>('.design-component')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.design-component__slide--active')).toBeInTheDocument()
  `,
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { MotionFadeExpose as MotionFadeExposeType, MotionFadeSelectedValue } from \'@dxtmisha/constructor/MotionFade\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation)
    // =========================================================================
    {
      id: 'MotionFadeAnimationSize',
      name: {
        en: 'Smooth size change',
        ru: 'Плавное изменение размера'
      },
      propsName: 'animationSize',
      setup: `
      const selected: Ref<MotionFadeSelectedValue> = ref('short')

      return {
        selected
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-size-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-size-long" @click="selected = 'long'">long</button>
          </div>

          <DesignComponent :selected="selected" animation-size>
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
          </DesignComponent>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            Neighboring element
          </div>
        </div>
      `,
      play: `
        const component = canvasElement.querySelector<HTMLElement>('.design-component')

        await expect(component).toHaveClass('design-component--size')

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-size-long')!)
        await waitFor(async () => {
          await expect(component?.querySelector('[data-key="long"]')).toHaveClass('design-component__slide--active')
        })
      `
    },
    {
      id: 'MotionFadeVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      setup: `
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-model-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-model-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-model-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-model-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <DesignComponent v-model:selected="selected">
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
          </DesignComponent>
        </div>
      `,
      play: `
        const component = canvasElement.querySelector<HTMLElement>('.design-component')
        const value = canvasElement.querySelector<HTMLElement>('.test-model-value')

        await expect(value).toHaveTextContent('Current value: slide1')
        await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('design-component__slide--active')

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-model-slide2')!)
        await waitFor(async () => {
          await expect(value).toHaveTextContent('Current value: slide2')
          await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('design-component__slide--active')
        })
      `
    },
    {
      id: 'MotionFadeEvents',
      name: {
        en: 'Transition events',
        ru: 'События перехода'
      },
      setup: `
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
      `,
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

          <DesignComponent :selected="selected" @start="onStart" @end="onEnd">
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
          </DesignComponent>
        </div>
      `,
      play: `
        const component = canvasElement.querySelector<HTMLElement>('.design-component')
        const eventLog = canvasElement.querySelector<HTMLElement>('.test-events-log')

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-events-slide2')!)
        await waitFor(async () => {
          await expect(eventLog).toHaveTextContent('start:slide2')
        })

        // jsdom does not run CSS animations, so the end of the animation is reported manually
        if (navigator.userAgent.includes('jsdom')) {
          await fireEvent.animationEnd(component!.querySelector('.design-component__slide--active')!)
        }

        await waitFor(async () => {
          await expect(eventLog).toHaveTextContent('end:slide2')
        }, { timeout: 2500 })
      `
    },
    {
      id: 'MotionFadeExpose',
      name: {
        en: 'Programmatic control (expose)',
        ru: 'Программное управление (expose)'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionFadeReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionFadeReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionFadeReference?.to('slide2')">to('slide2')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <DesignComponent ref="motionFadeReference" selected="slide1" @update:selected="onUpdateSelected">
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
          </DesignComponent>
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'MotionFadeSlots',
      name: {
        en: 'Dynamic slide slots',
        ru: 'Динамические слоты слайдов'
      },
      setup: `
      const selected: Ref<MotionFadeSelectedValue> = ref('overview')

      return {
        selected
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
          </div>

          <DesignComponent :selected="selected">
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
          </DesignComponent>
        </div>
      `,
      play: `
        await expect(canvasElement.querySelector('.test-slot-content-overview')).toBeInTheDocument()
        await expect(canvasElement.querySelector('.test-slot-content-details')).toBeNull()

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-slot-details')!)
        await waitFor(async () => {
          await expect(canvasElement.querySelector('.test-slot-content-details')).toHaveTextContent('Details slot content')
        })
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Prefixed with MotionFadeTest... and "Test: " / "Тест: ")
    // ONLY for constructor-level props/behavior!
    // NEVER add Tier 2 stories to the documentation section below!
    // =========================================================================
    {
      id: 'MotionFadeTestDom',
      name: {
        en: 'Test: DOM retention and the outgoing slide',
        ru: 'Тест: Удержание в DOM и уходящий слайд'
      },
      propsName: ['inDom', 'inDomSlide'],
      setup: `
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dom-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-dom-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-dom-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <div class="test-dom-lazy">
            <DesignComponent :selected="selected">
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
            </DesignComponent>
          </div>
          <div class="test-dom-all">
            <DesignComponent :selected="selected" in-dom>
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
            </DesignComponent>
          </div>
          <div class="test-dom-list">
            <DesignComponent :selected="selected" :in-dom-slide="['slide3']">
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
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
        const lazy = canvasElement.querySelector<HTMLElement>('.test-dom-lazy')
        const all = canvasElement.querySelector<HTMLElement>('.test-dom-all')
        const list = canvasElement.querySelector<HTMLElement>('.test-dom-list')

        await expect(lazy?.querySelectorAll('[data-key]').length).toBe(1)
        await expect(all?.querySelectorAll('[data-key]').length).toBe(3)
        await expect(list?.querySelectorAll('[data-key]').length).toBe(2)

        await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dom-slide2')!)
        await waitFor(async () => {
          const outgoing = lazy?.querySelector('[data-key="slide1"]')

          await expect(outgoing).toHaveClass('design-component__slide--previous')
          await expect(outgoing).toHaveAttribute('aria-hidden', 'true')
          await expect(outgoing).toHaveAttribute('inert')
        })
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MotionFade'} type={'motionFade'}/>

<template prop="animationSize">
<StorybookDescriptions componentName={'MotionFade'} type={'animationSize'}/>
<Canvas of={Component.MotionFadeAnimationSize}/>
</template>

<StorybookDescriptions componentName={'MotionFade'} type={'v-model'}/>
<Canvas of={Component.MotionFadeVModel}/>
    `,
    events: `
<StorybookDescriptions componentName={'MotionFade'} type={'event.start'}/>
<StorybookDescriptions componentName={'MotionFade'} type={'event.end'}/>
<Canvas of={Component.MotionFadeEvents}/>
    `,
    expose: `
<StorybookDescriptions componentName={'MotionFade'} type={'expose'}/>
<Canvas of={Component.MotionFadeExpose}/>
    `,
    slots: `
<StorybookDescriptions componentName={'MotionFade'} type={'slots'}/>
<Canvas of={Component.MotionFadeSlots}/>
    `
  },
  ai: {
    description: `
Low-level layout component that switches between content areas (slides) with the Material Design "fade through" animation: the outgoing slide fades out, then the new one fades in, without movement or scaling. Use it instead of MotionAxis when the views have no spatial order, such as bottom navigation sections or empty, loading and result states.
The animationSize prop animates the height and width change so neighboring elements move smoothly; inDom and inDomSlide keep slides in the DOM.
Controlled via the selected prop or v-model:selected / v-model:modelSelected, with named slide slots (#slide1, #slide2, etc.) and the exposed methods to, next, back.
    `,
    hide: true
  }
}
