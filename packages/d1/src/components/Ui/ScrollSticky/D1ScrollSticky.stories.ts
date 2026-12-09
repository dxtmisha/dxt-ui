import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ScrollSticky from './D1ScrollSticky.vue'
import { ScrollStickyWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ScrollSticky',
  component: D1ScrollSticky,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ScrollStickyWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ScrollStickyWikiStorybook.getWiki(),
  args: ScrollStickyWikiStorybook.getValues()
} satisfies Meta<typeof D1ScrollSticky>

export default meta

type Story = StoryObj<typeof meta>

export const ScrollSticky: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ScrollSticky },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding">
        <div style="height: 320px;"/>
        <D1ScrollSticky v-bind="args" style="max-width: 400px;">
          <div style="width: 1024px;">
            <h3>ScrollSticky Component Demo</h3>
            <p>This is a visualization demonstration of the scroll synchronization helper. The width of this area is set to 1024px to trigger horizontal scrolling. Scroll down to observe the sticky horizontal scrollbar sync in real time at the bottom of the viewport.</p>

            <h4>Understanding Scroll Synchronization</h4>
            <p>Scroll synchronization is a design pattern used when layout requirements force content to be wider than the available screen area. Typically, this occurs in complex data tables, comparative dashboards, or multi-column kanban boards. In these scenarios, the default browser scrollbar is only visible at the very bottom of the entire element.</p>

            <p>The ScrollSticky component addresses this usability issue by rendering a secondary horizontal scrollbar that adheres to the bottom of the viewport or scroll container. Scrolling either element updates the other in lockstep without snapback.</p>

            <h4>Technical Implementation Details</h4>
            <p>Under the hood, ScrollSticky coordinates reactive refs for the context container and sticky scrollbar via ResizeObserver and rAF-throttled scroll synchronization, maintaining native scroll smoothness and keyboard navigation.</p>
          </div>
        </D1ScrollSticky>
        <div style="height: 320px;"/>
      </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-scrollSticky')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-scrollSticky__context')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ScrollStickyVisible: Story = {
  name: 'Управление видимостью и пересчёт ширины',
  render: () => ({
    components: { D1ScrollSticky },
    setup() {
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
    },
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
          <D1ScrollSticky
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
          </D1ScrollSticky>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvas.getByTestId('scroll-sticky-visible')

    await expect(component.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()

    await step('Toggle visibility off and back on', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Hide Scrollbar' }))
      await waitFor(() => {
        expect(component.querySelector('.d1-scrollSticky__scroll')).toBeNull()
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Show Scrollbar' }))
      await waitFor(() => {
        expect(component.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
      })
    })

    await step('Resize content width and invoke slot onResize', async () => {
      await userEvent.click(canvas.getByRole('button', { name: /Toggle Width/ }))

      const contextElement = component.querySelector<HTMLElement>('.d1-scrollSticky__context')
      if (contextElement && contextElement.scrollWidth === 0) {
        Object.defineProperty(contextElement, 'scrollWidth', { value: 1400, configurable: true })
      }

      await userEvent.click(canvas.getByRole('button', { name: 'Recalculate' }))
      await waitFor(() => {
        const scrollElement = component.querySelector<HTMLElement>('.d1-scrollSticky__scroll')
        expect(scrollElement?.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1400px')
      })
    })
  }
}
export const ScrollStickySlots: Story = {
  name: 'Кастомные слоты #context и #scroll',
  render: () => ({
    components: { D1ScrollSticky },
    template: `
        
        <D1ScrollSticky data-testid="scroll-sticky-slots" style="max-width: 320px;">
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
        </D1ScrollSticky>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const customContext = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-context"]')
    const customScroll = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-scroll"]')

    await expect(customContext).toBeInTheDocument()
    await expect(customScroll).toBeInTheDocument()
    await expect(customContext).toHaveAttribute('role', 'region')
    await expect(customContext).toHaveClass('d1-scrollSticky__context')
    await expect(customScroll).toHaveClass('d1-scrollSticky__scroll')

    if (customContext && customScroll) {
      customContext.scrollLeft = 100
      customContext.dispatchEvent(new Event('scroll'))
      await waitFor(() => {
        expect(customScroll.scrollLeft).toBe(100)
      })
    }
  }
}
export const ScrollStickyTestVisibilityAndSlots: Story = {
  name: 'Тест: Двусторонняя синхронизация, видимость и кастомные слоты',
  render: () => ({
    components: { D1ScrollSticky },
    setup() {
      const visible = ref(true)
      const toggleVisible = () => {
        visible.value = !visible.value
      }
      return { visible, toggleVisible }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">Toggle Scrollbar</button>
          </div>
          <D1ScrollSticky
            data-testid="scroll-sticky-reactive"
            :visible="visible"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 60px;">Wide scrollable content</div>
          </D1ScrollSticky>
          <D1ScrollSticky
            data-testid="scroll-sticky-hidden-initial"
            :visible="false"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 40px;">Initially hidden scrollbar</div>
          </D1ScrollSticky>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const reactiveElement = canvas.getByTestId('scroll-sticky-reactive')
    const hiddenInitialElement = canvas.getByTestId('scroll-sticky-hidden-initial')

    await expect(reactiveElement.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
    await expect(hiddenInitialElement.querySelector('.d1-scrollSticky__scroll')).toBeNull()

    const contextElement = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__context')
    const scrollElement = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__scroll')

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
        expect(reactiveElement.querySelector('.d1-scrollSticky__scroll')).toBeNull()
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Scrollbar' }))
      await waitFor(() => {
        const restoredScroll = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__scroll')
        expect(restoredScroll).toBeInTheDocument()
        expect(restoredScroll?.scrollLeft).toBe(220)
      })
    })
  }
}
// :story-items [!] System label / Системная метка
