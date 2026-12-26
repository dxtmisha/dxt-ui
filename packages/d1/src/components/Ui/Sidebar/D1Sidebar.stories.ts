import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Sidebar from './D1Sidebar.vue'
import { SidebarWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Sidebar',
  component: D1Sidebar,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SidebarWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SidebarWikiStorybook.getWiki(),
  args: SidebarWikiStorybook.getValues()
} satisfies Meta<typeof D1Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Sidebar: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Sidebar },
    setup: () => ({ args }),
    template: `
      <D1Sidebar v-bind="args" adaptive="staticAlways">
      <p>Menu</p>
    </D1Sidebar>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-sidebar--adaptive--staticAlways')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SidebarSide: Story = {
  name: 'Открытие слева и справа',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const left = ref(false)
      const right = ref(false)

      return { left, right }
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <button class="wiki-storybook-button" type="button" @click="left = true">Left</button>
          <button class="wiki-storybook-button" type="button" @click="right = true">Right</button>
          <D1Sidebar v-model:open="left" aria-label="Left menu">
            <button type="button" @click="left = false">Close left</button>
          </D1Sidebar>
          <D1Sidebar v-model:open="right" side="right" aria-label="Right menu">
            <button type="button" @click="right = false">Close right</button>
          </D1Sidebar>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const panels = canvasElement.querySelectorAll('.d1-sidebar')
    await expect(panels[0]).toHaveClass('d1-sidebar--side--left')
    await expect(panels[1]).toHaveClass('d1-sidebar--side--right')

    await step('Open and close the left panel', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
      await waitFor(() => expect(panels[0]).toHaveClass('d1-sidebar--open'))
      await userEvent.click(canvas.getByRole('button', { name: 'Close left' }))
      await waitFor(() => expect(panels[0]).not.toHaveClass('d1-sidebar--open'))
    })
  }
}
export const SidebarStatic: Story = {
  name: 'Всегда видимая панель',
  render: () => ({
    components: { D1Sidebar },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1Sidebar adaptive="staticAlways" aria-label="Menu">
            <p>Menu</p>
          </D1Sidebar>
          <p>Page content</p>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component).toHaveClass('d1-sidebar--adaptive--staticAlways')
    await expect(component?.querySelector('[role="dialog"]')).toBeNull()
  }
}
export const SidebarEventOpen: Story = {
  name: 'Событие update:open',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const open = ref(false)
      const events = ref<string[]>([])

      const onUpdate = (value: boolean) => {
        open.value = value
        events.value.push(String(value))
      }

      return { open, events, onUpdate }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="open = true">Open</button>
          <div class="wiki-storybook-card">update:open: {{ events.join(', ') }}</div>
          <D1Sidebar :open="open" aria-label="Menu" @update:open="onUpdate">
            <button type="button">Item</button>
          </D1Sidebar>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Escape requests closing', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')?.contains(document.activeElement)).toBe(true))
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('false'))
    })
  }
}
export const SidebarExpose: Story = {
  name: 'Методы toOpen, toClose и toggle',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const sidebar = ref()
      const open = ref(false)

      return { sidebar, open }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="sidebar.toggle()">toggle()</button>
          <div class="wiki-storybook-card">open: {{ open }}</div>
          <D1Sidebar ref="sidebar" v-model:open="open" aria-label="Menu">
            <button type="button" @click="sidebar.toClose()">toClose()</button>
          </D1Sidebar>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Toggle and close', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'toggle()' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')).toHaveClass('d1-sidebar--open'))
      await userEvent.click(canvas.getByRole('button', { name: 'toClose()' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')).not.toHaveClass('d1-sidebar--open'))
    })
  }
}
export const SidebarTestProps: Story = {
  name: 'Тест: свойство модели, тег, подпись и подложка',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const open = ref(true)

      return { open }
    },
    template: `
        
        <D1Sidebar v-model:model-open="open" tag="section" aria-label="Filters">
          <p>Filters</p>
        </D1Sidebar>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component?.querySelector('section')).toHaveAttribute('aria-label', 'Filters')

    await step('Backdrop closes the panel', async () => {
      await waitFor(() => expect(component).toHaveClass('d1-sidebar--open'))
      await userEvent.click(component?.querySelector('[aria-hidden="true"]') as Element)
      await waitFor(() => expect(component).not.toHaveClass('d1-sidebar--open'))
    })
  }
}
// :story-items [!] System label / Системная метка
