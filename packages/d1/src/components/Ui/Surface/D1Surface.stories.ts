import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Surface from './D1Surface.vue'
import { SurfaceWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Surface',
  component: D1Surface,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: SurfaceWikiStorybook.getDescription()
      }
    }
  },
  argTypes: SurfaceWikiStorybook.getWiki(),
  args: SurfaceWikiStorybook.getValues()
} satisfies Meta<typeof D1Surface>

export default meta

type Story = StoryObj<typeof meta>

export const Surface: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Surface },
    setup: () => ({ args }),
    template: `
      <D1Surface v-bind="args">
        <p>
          The Surface component provides a clean panel container with an optional Cell header and main content area.
        </p>
      </D1Surface>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const SurfaceBasic: Story = {
  name: 'Базовая структура',
  render: () => ({
    components: { D1Surface },
    template: `
        
        <D1Surface
          label="Account Settings"
          caption="Updated"
          description="Manage your personal details and security preferences."
          icon="settings"
          icon-trailing="chevron_right"
        >
          <p>Welcome to your profile overview. Here you can update your name, bio, and contact information.</p>
        </D1Surface>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-surface__head')).toBeInTheDocument()
    await expect(component).toHaveTextContent('Account Settings')
    await expect(component).toHaveTextContent('Updated')
    await expect(component).toHaveTextContent('Manage your personal details and security preferences.')
    await expect(component).toHaveTextContent('Welcome to your profile overview.')
  }
}
export const SurfaceSlots: Story = {
  name: 'Использование слотов',
  render: () => ({
    components: { D1Surface },
    template: `
        
        <D1Surface>
          <template #label>
            <span data-testid="surface-label-slot">Label slot</span>
          </template>
          <template #caption>
            <span data-testid="surface-caption-slot">Caption slot</span>
          </template>
          <template #description>
            <span data-testid="surface-description-slot">Description slot</span>
          </template>
          <template #trailing>
            <span data-testid="surface-trailing-slot">Trailing slot</span>
          </template>
          <template #body>
            <span data-testid="surface-cell-body-slot">Cell body slot</span>
          </template>
          <template #default>
            <div data-testid="surface-default-slot">Default content slot</div>
          </template>
        </D1Surface>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-surface')
    await expect(component?.querySelector('[data-testid="surface-label-slot"]')).toHaveTextContent('Label slot')
    await expect(component?.querySelector('[data-testid="surface-caption-slot"]')).toHaveTextContent('Caption slot')
    await expect(component?.querySelector('[data-testid="surface-description-slot"]')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="surface-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component?.querySelector('[data-testid="surface-cell-body-slot"]')).toHaveTextContent('Cell body slot')
    await expect(component?.querySelector('[data-testid="surface-default-slot"]')).toHaveTextContent('Default content slot')
  }
}
export const SurfaceTestPropsAndCellAttrs: Story = {
  name: 'Тест: Семантический тег, свойства иконок, cellAttrs, числовой ноль и минимальный режим',
  render: () => ({
    components: { D1Surface },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + icon props + cellAttrs + IDs</div>
            <D1Surface
              data-testid="surface-semantic"
              tag="section"
              label="Explicit IDs"
              label-id="wiki-surface-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-surface-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-surface-icon': 'ok' }"
              icon-trailing="chevron_right"
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              :cell-attrs="{ class: 'wiki-custom-surface-cell', dynamic: true }"
            >
              <span>Body text</span>
            </D1Surface>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">minimal + numeric 0</div>
            <D1Surface data-testid="surface-minimal" class="wiki-custom-surface">
              <span>Only default content</span>
            </D1Surface>
            <D1Surface
              data-testid="surface-zero"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const semantic = canvasElement.querySelector('[data-testid="surface-semantic"]')
      expect(semantic?.tagName).toBe('SECTION')
      expect(semantic?.querySelector('#wiki-surface-lbl-id')).toHaveTextContent('Explicit IDs')
      expect(semantic?.querySelector('#wiki-surface-desc-id')).toHaveTextContent('Explicit description ID')
      expect(semantic?.querySelector('.d1-surface__head')).toHaveClass('wiki-custom-surface-cell')
      expect(semantic?.querySelector('[data-surface-icon="ok"]')).toBeInTheDocument()

      const minimal = canvasElement.querySelector('[data-testid="surface-minimal"]')
      expect(minimal).toHaveClass('wiki-custom-surface')
      expect(minimal?.querySelector('.d1-surface__head')).toBeNull()
      expect(minimal).toHaveTextContent('Only default content')

      const zeroSurface = canvasElement.querySelector('[data-testid="surface-zero"]')
      expect(zeroSurface?.querySelector('.d1-surface__head')).toBeInTheDocument()
      expect(zeroSurface).toHaveTextContent('0')
    })
  }
}
// :story-items [!] System label / Системная метка
