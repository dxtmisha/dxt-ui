import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ScrollSticky component properties
 *
 * Описания свойств компонента ScrollSticky
 */
export const wikiDescriptionsScrollSticky: StorybookComponentsDescriptionItem = {
  name: 'ScrollSticky',
  description: {
    en: 'Helper component for horizontal scroll synchronization with sticky positioning',
    ru: 'Вспомогательный компонент для синхронизации горизонтальной прокрутки с липким позиционированием'
  },
  possibilities: {
    en: [
      'sticky horizontal scrollbar positioned at the bottom',
      'two-way scroll synchronization with echo protection',
      'resize observation for element and content dimension changes',
      'hides standard native scrollbar on the target container',
      'visibility control and custom slot replacements (`#context`, `#scroll`)'
    ],
    ru: [
      'липкий горизонтальный скроллбар, расположенный внизу',
      'двусторонняя синхронизация прокрутки с защитой от эхо-отскока',
      'отслеживание изменений размеров элемента и содержимого',
      'скрытие стандартного системного скроллбара на целевом контейнере',
      'управление видимостью и кастомные слоты замены (`#context`, `#scroll`)'
    ]
  },
  render: `
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding">
        <div style="height: 320px;"/>
        <DesignComponent v-bind="args" style="max-width: 400px;">
          <div style="width: 1024px;">
            <h3>ScrollSticky Component Demo</h3>
            <p>This is a visualization demonstration of the scroll synchronization helper. The width of this area is set to 1024px to trigger horizontal scrolling. Scroll down to observe the sticky horizontal scrollbar sync in real time at the bottom of the viewport.</p>

            <h4>Understanding Scroll Synchronization</h4>
            <p>Scroll synchronization is a design pattern used when layout requirements force content to be wider than the available screen area. Typically, this occurs in complex data tables, comparative dashboards, or multi-column kanban boards. In these scenarios, the default browser scrollbar is only visible at the very bottom of the entire element.</p>

            <p>The ScrollSticky component addresses this usability issue by rendering a secondary horizontal scrollbar that adheres to the bottom of the viewport or scroll container. Scrolling either element updates the other in lockstep without snapback.</p>

            <h4>Technical Implementation Details</h4>
            <p>Under the hood, ScrollSticky coordinates reactive refs for the context container and sticky scrollbar via ResizeObserver and rAF-throttled scroll synchronization, maintaining native scroll smoothness and keyboard navigation.</p>
          </div>
        </DesignComponent>
        <div style="height: 320px;"/>
      </div>
    `,
  import: [
    'import { ref } from \'vue\''
  ],
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelector('.design-component__context')).toBeInTheDocument()
await expect(component?.querySelector('.design-component__scroll')).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (Included in documentation.body / slots)
    // =========================================================================
    {
      id: 'ScrollStickyVisible',
      name: {
        en: 'Visibility control and resize trigger',
        ru: 'Управление видимостью и пересчёт ширины'
      },
      propsName: ['visible'],
      setup: `
      const visible = ref(true)
      const contentWidth = ref(900)

      const toggleVisible = () => {
        visible.value = !visible.value
      }

      const toggleWidth = () => {
        contentWidth.value = contentWidth.value === 900 ? 1400 : 900
      }

      return {
        visible,
        contentWidth,
        toggleVisible,
        toggleWidth
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">
              {{ visible ? 'Hide Scrollbar' : 'Show Scrollbar' }}
            </button>
            <button type="button" class="wiki-storybook-button" @click="toggleWidth">
              Toggle Width ({{ contentWidth }}px)
            </button>
          </div>
          <DesignComponent
            data-testid="scroll-sticky-visible"
            :visible="visible"
            style="max-width: 320px;"
          >
            <template #default="{ onResize }">
              <div :style="{ width: contentWidth + 'px', height: '64px' }">
                <span>Wide content ({{ contentWidth }}px)</span>
                <button type="button" class="wiki-storybook-button" @click="onResize">Recalculate</button>
              </div>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const component = canvas.getByTestId('scroll-sticky-visible')

await expect(component.querySelector('.design-component__scroll')).toBeInTheDocument()

await step('Toggle visibility off and back on', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Hide Scrollbar' }))
  await waitFor(() => {
    expect(component.querySelector('.design-component__scroll')).toBeNull()
  })

  await userEvent.click(canvas.getByRole('button', { name: 'Show Scrollbar' }))
  await waitFor(() => {
    expect(component.querySelector('.design-component__scroll')).toBeInTheDocument()
  })
})

await step('Resize content width and invoke slot onResize', async () => {
  await userEvent.click(canvas.getByRole('button', { name: /Toggle Width/ }))

  const contextElement = component.querySelector<HTMLElement>('.design-component__context')
  if (contextElement && contextElement.scrollWidth === 0) {
    Object.defineProperty(contextElement, 'scrollWidth', { value: 1400, configurable: true })
  }

  await userEvent.click(canvas.getByRole('button', { name: 'Recalculate' }))
  await waitFor(() => {
    const scrollElement = component.querySelector<HTMLElement>('.design-component__scroll')
    expect(scrollElement?.style.getPropertyValue('--design-component-sys-width')).toBe('1400px')
  })
})
      `
    },
    {
      id: 'ScrollStickySlots',
      name: {
        en: 'Custom #context and #scroll slots',
        ru: 'Кастомные слоты #context и #scroll'
      },
      template: `
        <DesignComponent data-testid="scroll-sticky-slots" style="max-width: 320px;">
          <template #context="{ bindsContext }">
            <section
              v-bind="bindsContext"
              data-testid="scroll-sticky-custom-context"
              tabindex="0"
              role="region"
              aria-label="Custom scrollable region"
            >
              <div style="width: 840px; height: 48px;">Custom context wrapper content</div>
            </section>
          </template>
          <template #scroll="{ bindsScroll }">
            <div v-bind="bindsScroll" data-testid="scroll-sticky-custom-scroll"/>
          </template>
        </DesignComponent>
      `,
      play: `
const customContext = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-context"]')
const customScroll = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-scroll"]')

await expect(customContext).toBeInTheDocument()
await expect(customScroll).toBeInTheDocument()
await expect(customContext).toHaveAttribute('role', 'region')
await expect(customContext).toHaveClass('design-component__context')
await expect(customScroll).toHaveClass('design-component__scroll')

if (customContext && customScroll) {
  customContext.scrollLeft = 100
  customContext.dispatchEvent(new Event('scroll'))
  await waitFor(() => {
    expect(customScroll.scrollLeft).toBe(100)
  })
}
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Prefixed with ScrollStickyTest... and "Test: " / "Тест: ")
    // NEVER add Tier 2 stories to the documentation section below!
    // =========================================================================
    {
      id: 'ScrollStickyTestVisibilityAndSlots',
      name: {
        en: 'Test: Bidirectional scroll sync, visibility and custom slots',
        ru: 'Тест: Двусторонняя синхронизация, видимость и кастомные слоты'
      },
      propsName: ['visible'],
      setup: `
      const visible = ref(true)
      const toggleVisible = () => {
        visible.value = !visible.value
      }
      return { visible, toggleVisible }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">Toggle Scrollbar</button>
          </div>
          <DesignComponent
            data-testid="scroll-sticky-reactive"
            :visible="visible"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 60px;">Wide scrollable content</div>
          </DesignComponent>
          <DesignComponent
            data-testid="scroll-sticky-hidden-initial"
            :visible="false"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 40px;">Initially hidden scrollbar</div>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const reactiveElement = canvas.getByTestId('scroll-sticky-reactive')
const hiddenInitialElement = canvas.getByTestId('scroll-sticky-hidden-initial')

await expect(reactiveElement.querySelector('.design-component__scroll')).toBeInTheDocument()
await expect(hiddenInitialElement.querySelector('.design-component__scroll')).toBeNull()

const contextElement = reactiveElement.querySelector<HTMLElement>('.design-component__context')
const scrollElement = reactiveElement.querySelector<HTMLElement>('.design-component__scroll')

if (contextElement && scrollElement) {
  await step('Synchronize context -> scroll', async () => {
    contextElement.scrollLeft = 120
    contextElement.dispatchEvent(new Event('scroll'))
    await waitFor(() => {
      expect(scrollElement.scrollLeft).toBe(120)
    })
  })

  await step('Synchronize scroll -> context', async () => {
    scrollElement.scrollLeft = 220
    scrollElement.dispatchEvent(new Event('scroll'))
    await waitFor(() => {
      expect(contextElement.scrollLeft).toBe(220)
    })
  })
}

await step('Hide and restore sticky scrollbar', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Toggle Scrollbar' }))
  await waitFor(() => {
    expect(reactiveElement.querySelector('.design-component__scroll')).toBeNull()
  })

  await userEvent.click(canvas.getByRole('button', { name: 'Toggle Scrollbar' }))
  await waitFor(() => {
    const restoredScroll = reactiveElement.querySelector<HTMLElement>('.design-component__scroll')
    expect(restoredScroll).toBeInTheDocument()
    expect(restoredScroll?.scrollLeft).toBe(220)
  })
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ScrollSticky'} type={'scrollsticky'}/>
<Canvas of={Component.ScrollStickyVisible}/>
    `,
    slots: `
<StorybookDescriptions componentName={'ScrollSticky'} type={'slots'}/>
<Canvas of={Component.ScrollStickySlots}/>
    `
  },
  ai: {
    description: `
Sticky layout helper providing a synchronized horizontal scrollbar at the bottom of the viewport or container. Synchronizes the scroll position with a target scrollable container (e.g. table, wide grid) in two directions with echo protection.
Includes automatic resize observation using ResizeObserver to ensure robust positioning and synchronization during window and container layout shifts.
    `,
    hide: true
  }
}
