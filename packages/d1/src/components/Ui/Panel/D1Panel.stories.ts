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
    const panel = canvasElement.querySelector<HTMLElement>('.d1-panel')
    await expect(panel).toBeInTheDocument()
    await expect(panel?.tagName).toBe('DIV')
    await expect(panel).not.toHaveClass('d1-panel--divider')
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
            <span>Toolbar</span>
          </D1Panel>
          <D1Panel divider>
            <span>Filters</span>
          </D1Panel>
          <D1Panel>
            <span>Content</span>
          </D1Panel>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const panels = canvasElement.querySelectorAll('.d1-panel')
    await expect(panels.length).toBe(3)
    await expect(panels[0]).toHaveClass('d1-panel--divider')
    await expect(panels[1]).toHaveClass('d1-panel--divider')
    await expect(panels[2]).not.toHaveClass('d1-panel--divider')
  }
}
export const PanelTestTagAndSlot: Story = {
  name: 'Тест: Корневой тег, комбинации divider, слияние атрибутов и слот',
  render: () => ({
    components: { D1Panel },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">header + divider=false + attrs</div>
            <D1Panel
              tag="header"
              :divider="false"
              aria-label="Toolbar"
              class="custom-panel-class"
              style="min-height: 24px;"
              data-testid="panel-header"
            >
              <button type="button" class="wiki-storybook-button">First</button>
              <button type="button" class="wiki-storybook-button">Second</button>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + divider</div>
            <D1Panel tag="section" divider data-testid="panel-section-divider">
              <span>Section content</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Panel tag="" data-testid="panel-empty-tag">
              <span>Empty tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Panel tag="   " data-testid="panel-blank-tag">
              <span>Blank tag fallback</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">trimmed footer + divider</div>
            <D1Panel tag=" footer " divider data-testid="panel-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Panel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty slot</div>
            <D1Panel data-testid="panel-empty-slot"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const headerPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-header"]')
    await expect(headerPanel?.tagName).toBe('HEADER')
    await expect(headerPanel?.children.length).toBe(2)
    await expect(headerPanel).toHaveAttribute('aria-label', 'Toolbar')
    await expect(headerPanel).toHaveClass('d1-panel')
    await expect(headerPanel).toHaveClass('custom-panel-class')
    await expect(headerPanel?.style.minHeight).toBe('24px')
    await expect(headerPanel).not.toHaveClass('d1-panel--divider')

    const sectionPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-section-divider"]')
    await expect(sectionPanel?.tagName).toBe('SECTION')
    await expect(sectionPanel).toHaveClass('d1-panel--divider')
    await expect(sectionPanel).toHaveTextContent('Section content')

    const emptyTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-tag"]')
    await expect(emptyTagPanel?.tagName).toBe('DIV')
    await expect(emptyTagPanel).not.toHaveClass('d1-panel--divider')

    const blankTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-blank-tag"]')
    await expect(blankTagPanel?.tagName).toBe('DIV')
    await expect(blankTagPanel).not.toHaveClass('d1-panel--divider')

    const trimmedTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-trimmed-tag"]')
    await expect(trimmedTagPanel?.tagName).toBe('FOOTER')
    await expect(trimmedTagPanel).toHaveClass('d1-panel--divider')

    const emptySlotPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-slot"]')
    await expect(emptySlotPanel?.tagName).toBe('DIV')
    await expect(emptySlotPanel?.textContent?.trim()).toBe('')
  }
}
// :story-items [!] System label / Системная метка
