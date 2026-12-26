import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Panel from './D1Panel.vue'
import { PanelWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Panel',
  component: D1Panel,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: PanelWikiStorybook.getDescription()
      }
    }
  },
  argTypes: PanelWikiStorybook.getWiki(),
  args: PanelWikiStorybook.getValues()
} satisfies Meta<typeof D1Panel>

export default meta

type Story = StoryObj<typeof meta>

export const Panel: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Panel },
    setup: () => ({ args }),
    template: `
      <D1Panel v-bind="args">
      <span>Panel content</span>
    </D1Panel>
    `
  }),
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector('.d1-panel')
    await expect(panel).toBeInTheDocument()
    await expect(panel).toHaveTextContent('Panel content')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const PanelDivider: Story = {
  name: 'Разделитель',
  render: () => ({
    components: { D1Panel },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Panel divider>
            <span>First row</span>
          </D1Panel>
          <D1Panel divider>
            <span>Second row</span>
          </D1Panel>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const panels = canvasElement.querySelectorAll('.d1-panel')
    await expect(panels.length).toBe(2)
    await expect(panels[0]).toHaveClass('d1-panel--divider')
    await expect(panels[1]).toHaveClass('d1-panel--divider')
  }
}
export const PanelTestTagAndSlot: Story = {
  name: 'Тест: Корневой тег, содержимое слота и атрибуты',
  render: () => ({
    components: { D1Panel },
    template: `
        
        <D1Panel tag="header" aria-label="Toolbar" data-testid="panel-header">
          <button type="button" class="wiki-storybook-button">First</button>
          <button type="button" class="wiki-storybook-button">Second</button>
        </D1Panel>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const panel = canvasElement.querySelector('[data-testid="panel-header"]')
    await expect(panel?.tagName).toBe('HEADER')
    await expect(panel?.children.length).toBe(2)
    await expect(panel).toHaveAttribute('aria-label', 'Toolbar')
    await expect(panel).not.toHaveClass('d1-panel--divider')
  }
}
// :story-items [!] System label / Системная метка
