import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Drawer from './D1Drawer.vue'
import { DrawerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { DrawerExpose as DrawerExposeType } from '@dxtmisha/constructor/Drawer'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Drawer',
  component: D1Drawer,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: DrawerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: DrawerWikiStorybook.getWiki(),
  args: DrawerWikiStorybook.getValues()
} satisfies Meta<typeof D1Drawer>

export default meta

type Story = StoryObj<typeof meta>

export const Drawer: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Drawer },
    setup: () => ({ args }),
    template: `
      <D1Drawer v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" v-bind="binds">Open Drawer</button>
      </template>
      <template #title>
        <h3>Drawer Panel</h3>
      </template>
      <template #default>
        <p>Panel content rendered inside Drawer.</p>
      </template>
    </D1Drawer>
    `
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
    await expect(triggerButton).toBeInTheDocument()
    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      const panel = document.querySelector<HTMLElement>('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')
      await expect(panel).toBeInTheDocument()
      await expect(panel).toHaveTextContent('Drawer Panel')
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const panel = document.querySelector<HTMLElement>('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')
      await expect(panel).toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const DrawerPositions: Story = {
  name: 'Стороны открытия (right, left, top, bottom)',
  render: () => ({
    components: { D1Drawer },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Drawer position="right">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-right-trigger" v-bind="binds">Right</button>
            </template>
            <template #title><h3>Right Drawer</h3></template>
            <p>Slides in from the right edge.</p>
          </D1Drawer>
          <D1Drawer position="left">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-left-trigger" v-bind="binds">Left</button>
            </template>
            <template #title><h3>Left Drawer</h3></template>
            <p>Slides in from the left edge.</p>
          </D1Drawer>
          <D1Drawer position="top">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-top-trigger" v-bind="binds">Top</button>
            </template>
            <template #title><h3>Top Drawer</h3></template>
            <p>Slides in from the top edge.</p>
          </D1Drawer>
          <D1Drawer position="bottom">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-bottom-trigger" v-bind="binds">Bottom</button>
            </template>
            <template #title><h3>Bottom Drawer</h3></template>
            <p>Slides in from the bottom edge.</p>
          </D1Drawer>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('drawer-left-trigger'))
    await waitFor(async () => {
      const panel = document.querySelector<HTMLElement>('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')
      await expect(panel).toBeInTheDocument()
      await expect(panel).toHaveClass('d1-drawer--position--left')
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const panel = document.querySelector<HTMLElement>('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')
      await expect(panel).toBeNull()
    })
  }
}
export const DrawerVModel: Story = {
  name: 'Двусторонняя привязка (v-model:open и v-model:modelOpen)',
  render: () => ({
    components: { D1Drawer },
    setup() {
      const openState = ref(false)
      const modelOpenState = ref(false)
      return { openState, modelOpenState }
    },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <button class="wiki-storybook-button" data-testid="open-vmodel" @click="openState = true">
            Open v-model:open ({{ openState }})
          </button>
          <button class="wiki-storybook-button" data-testid="open-model" @click="modelOpenState = true">
            Open v-model:modelOpen ({{ modelOpenState }})
          </button>

          <D1Drawer v-model:open="openState">
            <template #title><h3>Controlled Drawer (open)</h3></template>
            <p>Synced with v-model:open.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-vmodel">Close</button>
            </template>
          </D1Drawer>

          <D1Drawer v-model:model-open="modelOpenState" position="left">
            <template #title><h3>Controlled Drawer (modelOpen)</h3></template>
            <p>Synced with v-model:modelOpen.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-model">Close</button>
            </template>
          </D1Drawer>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('open-vmodel'))
    await waitFor(async () => {
      await expect(document.querySelector('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')).toBeInTheDocument()
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(canvas.getByTestId('open-vmodel')).toHaveTextContent('false')
    })
  }
}
export const DrawerBarsAndActions: Story = {
  name: 'Шапка, подвал и управление разделителями',
  render: () => ({
    components: { D1Drawer },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Drawer :divider="true" bars-label="Cart summary" bars-description="2 items selected">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-divider-on" v-bind="binds">With divider</button>
            </template>
            <p>Body separated by header and footer dividers.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button">Checkout</button>
            </template>
          </D1Drawer>
          <D1Drawer :divider="false" bars-label="Filters">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-divider-off" v-bind="binds">Without divider</button>
            </template>
            <p>Minimal drawer without divider lines.</p>
          </D1Drawer>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('drawer-divider-off'))
    await waitFor(async () => {
      const panel = document.querySelector<HTMLElement>('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')
      await expect(panel).toBeInTheDocument()
      await expect(panel).not.toHaveClass('d1-drawer--divider')
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(document.querySelector('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')).toBeNull()
    })
  }
}
export const DrawerTestMethods: Story = {
  name: 'Тест: экспортируемые методы (open, getOpen)',
  render: () => ({
    components: { D1Drawer },
    setup() {
      const drawerReference = ref<DrawerExposeType>()
      const statusText = ref('closed')
      const openDrawer = () => {
        drawerReference.value?.setOpen(true)
        statusText.value = drawerReference.value?.getOpen() ? 'open' : 'closed'
      }
      return { drawerReference, statusText, openDrawer }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" data-testid="expose-open" @click="openDrawer">Open via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-status">{{ statusText }}</div>
          <D1Drawer ref="drawerReference">
            <template #title><h3>Exposed Drawer</h3></template>
            <p>Opened programmatically.</p>
          </D1Drawer>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('expose-open'))
    await waitFor(async () => {
      await expect(document.querySelector('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')).toBeInTheDocument()
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(document.querySelector('.d1-drawer[data-status="open"], .d1-drawer[data-status="flash"]')).toBeNull()
    })
  }
}
// :story-items [!] System label / Системная метка
