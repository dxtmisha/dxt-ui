import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MotionScroll component properties
 *
 * Описания свойств компонента MotionScroll
 */
export const wikiDescriptionsMotionScroll: StorybookComponentsDescriptionItem = {
  name: 'MotionScroll',
  description: {
    en: 'A bidirectional infinite scroll container with sentinel edge detection, bounded page state, and scroll-offset preservation.',
    ru: 'Двунаправленный контейнер бесконечной прокрутки с отслеживанием границ сенсорами, ограничением страниц и сохранением позиции скролла.'
  },
  possibilities: {
    en: [
      'bidirectional sentinel observation via IntersectionObserver with passive scroll fallback',
      'scroll-offset preservation when prepending content above the viewport (`preserveScroll`)',
      'bounded page index management (`minPage`, `maxPage`, `step`)',
      'two-way binding via `v-model:page` and `v-model:modelPage`',
      'scoped default slot with `page`, `isAtMin`, `isAtMax`, and `scrollToPage`',
      'imperative exposed API (`getPage`, `setPage`, `scrollToPage`, `scrollToTop`, `scrollToBottom`, `isAtMin`, `isAtMax`)'
    ],
    ru: [
      'двунаправленное наблюдение за сенсорами через IntersectionObserver с резервным пассивным слушателем scroll',
      'сохранение позиции прокрутки при добавлении содержимого сверху (`preserveScroll`)',
      'управление индексом страницы в заданных границах (`minPage`, `maxPage`, `step`)',
      'двусторонняя привязка через `v-model:page` и `v-model:modelPage`',
      'параметры слота по умолчанию: `page`, `isAtMin`, `isAtMax` и `scrollToPage`',
      'императивное экспортируемое API (`getPage`, `setPage`, `scrollToPage`, `scrollToTop`, `scrollToBottom`, `isAtMin`, `isAtMax`)'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
      style="height: 220px;"
    >
      <template #default="{ page, isAtMin, isAtMax }">
        <div class="wiki-storybook-card">
          Active page: {{ page }} | min: {{ isAtMin }} | max: {{ isAtMax }}
        </div>
        <div
          v-for="item in [0, 1, 2, 3, 4, 5]"
          :key="item"
          :data-motion-scroll-page="item"
          style="padding: 20px 12px; border-bottom: 1px solid currentColor;"
        >
          Page item {{ item }}
        </div>
      </template>
    </DesignComponent>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.tagName).toBe('DIV')

const sentinelTop = component?.querySelector<HTMLElement>('.design-component__sentinelTop')
const sentinelBottom = component?.querySelector<HTMLElement>('.design-component__sentinelBottom')
const content = component?.querySelector<HTMLElement>('.design-component__content')

await expect(sentinelTop).toBeInTheDocument()
await expect(sentinelTop).toHaveAttribute('aria-hidden', 'true')
await expect(sentinelBottom).toBeInTheDocument()
await expect(sentinelBottom).toHaveAttribute('aria-hidden', 'true')
await expect(content).toBeInTheDocument()
  `,
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { MotionScrollEvent, MotionScrollExpose } from \'@dxtmisha/constructor/MotionScroll\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1 description = 1 story)
    // =========================================================================
    {
      id: 'MotionScrollBounds',
      name: {
        en: 'Page bounds and step',
        ru: 'Границы страниц и шаг смещения'
      },
      propsName: ['minPage', 'maxPage', 'step', 'page'],
      setup: `
      const boundedPage: Ref<number> = ref(0)
      const motionScrollReference: Ref<MotionScrollExpose | undefined> = ref()

      const stepBackward = (): void => {
        motionScrollReference.value?.setPage(boundedPage.value - 2)
      }

      const stepForward = (): void => {
        motionScrollReference.value?.setPage(boundedPage.value + 2)
      }

      return {
        boundedPage,
        motionScrollReference,
        stepBackward,
        stepForward
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="stepBackward">Step -2</button>
            <button class="wiki-storybook-button" @click="stepForward">Step +2</button>
            <div class="wiki-storybook-card">Page: {{ boundedPage }}</div>
          </div>

          <DesignComponent
            ref="motionScrollReference"
            v-model:page="boundedPage"
            :min-page="-2"
            :max-page="2"
            :step="2"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 160px;"
          >
            <template #default="{ page, isAtMin, isAtMax }">
              <div class="wiki-storybook-item__label">
                page={{ page }} | isAtMin={{ isAtMin }} | isAtMax={{ isAtMax }}
              </div>
              <div style="height: 280px;">Bounded scroll region (-2..2, step 2)</div>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const label = canvasElement.querySelector<HTMLElement>('.wiki-storybook-item__label')
const backwardButton = canvas.getByRole('button', { name: 'Step -2' })
const forwardButton = canvas.getByRole('button', { name: 'Step +2' })

await expect(statusCard).toHaveTextContent('Page: 0')
await expect(label).toHaveTextContent('isAtMin=false | isAtMax=false')

await step('Clamp to minPage (-2)', async () => {
  await userEvent.click(backwardButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('Page: -2')
    expect(label).toHaveTextContent('isAtMin=true | isAtMax=false')
  })
})

await step('Step forward beyond maxPage and clamp to 2', async () => {
  await userEvent.click(forwardButton)
  await userEvent.click(forwardButton)
  await userEvent.click(forwardButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('Page: 2')
    expect(label).toHaveTextContent('isAtMin=false | isAtMax=true')
  })
})
      `
    },
    {
      id: 'MotionScrollPreserveScroll',
      name: {
        en: 'Scroll-offset preservation',
        ru: 'Сохранение позиции прокрутки'
      },
      propsName: ['preserveScroll', 'threshold', 'page'],
      setup: `
      const scrollPage: Ref<number> = ref(0)
      const preserveEnabled: Ref<boolean> = ref(true)
      const pagesList: Ref<number[]> = ref([0, 1, 2])
      const prependCount: Ref<number> = ref(0)

      const onReachTop = (event: MotionScrollEvent): void => {
        if (!pagesList.value.includes(event.page)) {
          pagesList.value = [event.page, ...pagesList.value]
          prependCount.value += 1
        }
      }

      const togglePreserve = (): void => {
        preserveEnabled.value = !preserveEnabled.value
      }

      return {
        scrollPage,
        preserveEnabled,
        pagesList,
        prependCount,
        onReachTop,
        togglePreserve
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="togglePreserve">
              preserveScroll: {{ preserveEnabled }}
            </button>
            <div class="wiki-storybook-card">
              Page: {{ scrollPage }} | Prepends: {{ prependCount }}
            </div>
          </div>

          <DesignComponent
            v-model:page="scrollPage"
            :min-page="-4"
            :max-page="4"
            :preserve-scroll="preserveEnabled"
            threshold="64px 0px"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 180px;"
            @reach-top="onReachTop"
          >
            <div
              v-for="pageNumber in pagesList"
              :key="pageNumber"
              :data-motion-scroll-page="pageNumber"
              style="height: 120px; padding: 12px; border-bottom: 1px solid currentColor;"
            >
              Section page {{ pageNumber }}
            </div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const toggleButton = canvas.getByRole('button')
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const container = canvasElement.querySelector<HTMLElement>('.design-component')

await expect(toggleButton).toHaveTextContent('preserveScroll: true')
await expect(container).toBeInTheDocument()
await expect(statusCard).toHaveTextContent('Page: 0')

await step('Toggle preserveScroll setting', async () => {
  await userEvent.click(toggleButton)
  await waitFor(() => {
    expect(toggleButton).toHaveTextContent('preserveScroll: false')
  })
})
      `
    },
    {
      id: 'MotionScrollEventPageChange',
      name: {
        en: 'pageChange event',
        ru: 'Событие pageChange'
      },
      setup: `
      const motionScrollReference: Ref<MotionScrollExpose | undefined> = ref()
      const pageChangeHistory: Ref<string[]> = ref([])

      const onPageChange = (event: MotionScrollEvent): void => {
        pageChangeHistory.value = [
          ...pageChangeHistory.value,
          event.previousPage + '->' + event.page + ':' + event.direction
        ]
      }

      const goNext = (): void => {
        const current = motionScrollReference.value?.getPage() ?? 0
        motionScrollReference.value?.setPage(current + 1)
      }

      const goPrevious = (): void => {
        const current = motionScrollReference.value?.getPage() ?? 0
        motionScrollReference.value?.setPage(current - 1)
      }

      return {
        motionScrollReference,
        pageChangeHistory,
        onPageChange,
        goNext,
        goPrevious
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="goNext">Next Page</button>
            <button class="wiki-storybook-button" @click="goPrevious">Previous Page</button>
            <div class="wiki-storybook-card">Log: {{ pageChangeHistory.join(', ') }}</div>
          </div>

          <DesignComponent
            ref="motionScrollReference"
            :min-page="-2"
            :max-page="2"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 140px;"
            @page-change="onPageChange"
          >
            <div style="height: 220px;">Page change event monitoring container</div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const nextButton = canvas.getByRole('button', { name: 'Next Page' })
const previousButton = canvas.getByRole('button', { name: 'Previous Page' })

await step('Emit pageChange with direction next', async () => {
  await userEvent.click(nextButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('0->1:next')
  })
})

await step('Emit pageChange with direction previous', async () => {
  await userEvent.click(previousButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('1->0:previous')
  })
})
      `
    },
    {
      id: 'MotionScrollEventReachTop',
      name: {
        en: 'reachTop event',
        ru: 'Событие reachTop'
      },
      setup: `
      const topEvents: Ref<string[]> = ref([])
      const motionScrollReference: Ref<MotionScrollExpose | undefined> = ref()

      const onReachTop = (event: MotionScrollEvent): void => {
        topEvents.value = [
          ...topEvents.value,
          event.previousPage + '->' + event.page
        ]
      }

      const jumpToTop = (): void => {
        motionScrollReference.value?.scrollToTop()
      }

      return {
        topEvents,
        motionScrollReference,
        onReachTop,
        jumpToTop
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="jumpToTop">Scroll To Top</button>
            <div class="wiki-storybook-card">reachTop: {{ topEvents.join(', ') }}</div>
          </div>

          <DesignComponent
            ref="motionScrollReference"
            :min-page="-3"
            :max-page="3"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 160px;"
            @reach-top="onReachTop"
          >
            <div style="height: 520px; padding: 12px;">Scroll to top boundary</div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const container = canvasElement.querySelector<HTMLElement>('.design-component')
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const topButton = canvas.getByRole('button', { name: 'Scroll To Top' })
const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

await userEvent.click(topButton)
if (isJsdom && container) {
  Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 600 })
  Object.defineProperty(container, 'clientHeight', { configurable: true, value: 160 })
  container.scrollTop = 0
  container.dispatchEvent(new Event('scroll'))
}

await waitFor(() => {
  expect(statusCard).toHaveTextContent('reachTop: 0->-1')
})
      `
    },
    {
      id: 'MotionScrollEventReachBottom',
      name: {
        en: 'reachBottom event',
        ru: 'Событие reachBottom'
      },
      setup: `
      const bottomEvents: Ref<string[]> = ref([])
      const motionScrollReference: Ref<MotionScrollExpose | undefined> = ref()

      const onReachBottom = (event: MotionScrollEvent): void => {
        bottomEvents.value = [
          ...bottomEvents.value,
          event.previousPage + '->' + event.page
        ]
      }

      const jumpToBottom = (): void => {
        motionScrollReference.value?.scrollToBottom()
      }

      return {
        bottomEvents,
        motionScrollReference,
        onReachBottom,
        jumpToBottom
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="jumpToBottom">Scroll To Bottom</button>
            <div class="wiki-storybook-card">reachBottom: {{ bottomEvents.join(', ') }}</div>
          </div>

          <DesignComponent
            ref="motionScrollReference"
            :min-page="-3"
            :max-page="3"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 160px;"
            @reach-bottom="onReachBottom"
          >
            <div style="height: 520px; padding: 12px;">Scroll to bottom boundary</div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const container = canvasElement.querySelector<HTMLElement>('.design-component')
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const bottomButton = canvas.getByRole('button', { name: 'Scroll To Bottom' })
const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

await userEvent.click(bottomButton)
if (isJsdom && container) {
  Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 600 })
  Object.defineProperty(container, 'clientHeight', { configurable: true, value: 160 })
  container.scrollTop = 440
  container.dispatchEvent(new Event('scroll'))
}

await waitFor(() => {
  expect(statusCard).toHaveTextContent('reachBottom: 0->1')
})
      `
    },
    {
      id: 'MotionScrollExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const motionScrollReference: Ref<MotionScrollExpose | undefined> = ref()
      const readout: Ref<string> = ref('page=0 min=false max=false')

      const syncReadout = (): void => {
        const instance = motionScrollReference.value
        if (!instance) {
          return
        }
        readout.value = 'page=' + instance.getPage() + ' min=' + instance.isAtMin() + ' max=' + instance.isAtMax()
      }

      const setPageTarget = (page: number): void => {
        motionScrollReference.value?.setPage(page)
        motionScrollReference.value?.scrollToPage(page)
        syncReadout()
      }

      const scrollTopAction = (): void => {
        motionScrollReference.value?.scrollToTop()
        syncReadout()
      }

      const scrollBottomAction = (): void => {
        motionScrollReference.value?.scrollToBottom()
        syncReadout()
      }

      return {
        motionScrollReference,
        readout,
        setPageTarget,
        scrollTopAction,
        scrollBottomAction
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="setPageTarget(2)">setPage(2)</button>
            <button class="wiki-storybook-button" @click="setPageTarget(-2)">setPage(-2)</button>
            <button class="wiki-storybook-button" @click="scrollTopAction">scrollToTop</button>
            <button class="wiki-storybook-button" @click="scrollBottomAction">scrollToBottom</button>
            <div class="wiki-storybook-card">{{ readout }}</div>
          </div>

          <DesignComponent
            ref="motionScrollReference"
            :min-page="-2"
            :max-page="2"
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            style="height: 160px;"
          >
            <div
              v-for="pageNumber in [-2, -1, 0, 1, 2]"
              :key="pageNumber"
              :data-motion-scroll-page="pageNumber"
              style="height: 100px; padding: 12px; border-bottom: 1px solid currentColor;"
            >
              Target marker {{ pageNumber }}
            </div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const setMaxButton = canvas.getByRole('button', { name: 'setPage(2)' })
const setMinButton = canvas.getByRole('button', { name: 'setPage(-2)' })
const topButton = canvas.getByRole('button', { name: 'scrollToTop' })
const bottomButton = canvas.getByRole('button', { name: 'scrollToBottom' })

await step('Call setPage(2) and verify max boundary', async () => {
  await userEvent.click(setMaxButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('page=2 min=false max=true')
  })
})

await step('Call setPage(-2) and verify min boundary', async () => {
  await userEvent.click(setMinButton)
  await waitFor(() => {
    expect(statusCard).toHaveTextContent('page=-2 min=true max=false')
  })
})

await step('Call scrollToTop and scrollToBottom', async () => {
  await userEvent.click(bottomButton)
  await userEvent.click(topButton)
  await expect(statusCard).toHaveTextContent('page=-2 min=true max=false')
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor props & edge cases only)
    // NEVER include Tier 2 stories in documentation below!
    // =========================================================================
    {
      id: 'MotionScrollTestStatesAndTags',
      name: {
        en: 'Test: disabled state, tag variants and attribute merging',
        ru: 'Тест: состояние disabled, варианты tag и объединение атрибутов'
      },
      propsName: ['disabled', 'tag'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            disabled
            class="test-disabled custom-scroll-class"
            data-custom="disabled-case"
            style="height: 120px;"
          >
            <div class="wiki-storybook-item__label">disabled</div>
          </DesignComponent>

          <DesignComponent
            tag="section"
            class="test-tag-section"
            data-custom="section-case"
            style="height: 120px;"
          >
            <div class="wiki-storybook-item__label">section tag</div>
          </DesignComponent>

          <DesignComponent
            tag="article"
            class="test-tag-article"
            data-custom="article-case"
            style="height: 120px;"
          >
            <div class="wiki-storybook-item__label">article tag</div>
          </DesignComponent>
        </div>
      `,
      play: `
const disabledElement = canvasElement.querySelector<HTMLElement>('.test-disabled')
const sectionElement = canvasElement.querySelector<HTMLElement>('.test-tag-section')
const articleElement = canvasElement.querySelector<HTMLElement>('.test-tag-article')

await expect(disabledElement?.tagName).toBe('DIV')
await expect(disabledElement).toHaveClass('design-component--disabled')
await expect(disabledElement).toHaveClass('custom-scroll-class')
await expect(disabledElement).toHaveAttribute('data-custom', 'disabled-case')

await expect(sectionElement?.tagName).toBe('SECTION')
await expect(sectionElement).toHaveAttribute('data-custom', 'section-case')

await expect(articleElement?.tagName).toBe('ARTICLE')
await expect(articleElement).toHaveAttribute('data-custom', 'article-case')
      `
    },
    {
      id: 'MotionScrollTestModelAndBoundaries',
      name: {
        en: 'Test: modelPage precedence, invalid step and preserveScroll false',
        ru: 'Тест: приоритет modelPage, некорректный step и preserveScroll false'
      },
      propsName: ['modelPage', 'page', 'minPage', 'maxPage', 'step', 'preserveScroll', 'threshold'],
      setup: `
      const externalModelPage: Ref<number> = ref(3)
      const receivedEvents: Ref<string[]> = ref([])

      const onReachBottom = (event: MotionScrollEvent): void => {
        receivedEvents.value = [...receivedEvents.value, event.previousPage + '->' + event.page]
      }

      return {
        externalModelPage,
        receivedEvents,
        onReachBottom
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Events: {{ receivedEvents.join(', ') }}</div>
          <DesignComponent
            v-model:model-page="externalModelPage"
            :page="0"
            :min-page="0"
            :max-page="5"
            :step="0"
            :preserve-scroll="false"
            threshold="32px 0px"
            class="test-model-precedence"
            style="height: 140px;"
            @reach-bottom="onReachBottom"
          >
            <template #default="{ page, isAtMin, isAtMax }">
              <div class="test-slot-readout">
                page={{ page }} min={{ isAtMin }} max={{ isAtMax }}
              </div>
              <div style="height: 460px;">Scroll content for boundary test</div>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const readout = canvasElement.querySelector<HTMLElement>('.test-slot-readout')
const statusCard = canvasElement.querySelector<HTMLElement>('.wiki-storybook-card')
const container = canvasElement.querySelector<HTMLElement>('.test-model-precedence')
const isJsdom = typeof navigator !== 'undefined' && navigator.userAgent.includes('jsdom')

await expect(readout).toHaveTextContent('page=3 min=false max=false')

if (isJsdom && container) {
  Object.defineProperty(container, 'scrollHeight', { configurable: true, value: 500 })
  Object.defineProperty(container, 'clientHeight', { configurable: true, value: 140 })
  container.scrollTop = 360
  container.dispatchEvent(new Event('scroll'))
}

await waitFor(() => {
  expect(readout).toHaveTextContent('page=4 min=false max=false')
  expect(statusCard).toHaveTextContent('3->4')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MotionScroll'} type={'motionScroll'}/>

<StorybookDescriptions componentName={'MotionScroll'} type={'bounds'}/>
<Canvas of={Component.MotionScrollBounds}/>

<StorybookDescriptions componentName={'MotionScroll'} type={'preserveScroll'}/>
<Canvas of={Component.MotionScrollPreserveScroll}/>
    `,
    events: `
<StorybookDescriptions componentName={'MotionScroll'} type={'event.pageChange'}/>
<Canvas of={Component.MotionScrollEventPageChange}/>

<StorybookDescriptions componentName={'MotionScroll'} type={'event.reachTop'}/>
<Canvas of={Component.MotionScrollEventReachTop}/>

<StorybookDescriptions componentName={'MotionScroll'} type={'event.reachBottom'}/>
<Canvas of={Component.MotionScrollEventReachBottom}/>
    `,
    expose: `
<StorybookDescriptions componentName={'MotionScroll'} type={'expose'}/>
<Canvas of={Component.MotionScrollExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <MotionScroll
          v-bind="args"
          style="height: 200px;"
        >
          <div style="height: 400px;">Scrollable content</div>
        </MotionScroll>
      </div>
    `,
    description: 'Bidirectional infinite scroll container with sentinel edge detection, bounded page state, preserveScroll offset compensation, and passive scroll fallback.',
    hide: true
  }
}
