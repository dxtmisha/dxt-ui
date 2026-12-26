import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Panel component properties
 *
 * Описания свойств компонента Panel
 */
export const wikiDescriptionsPanel: StorybookComponentsDescriptionItem = {
  name: 'Panel',
  description: {
    en: 'A padded container for any content',
    ru: 'Контейнер с отступами для любого содержимого'
  },
  possibilities: {
    en: [
      'any content through the default slot',
      'paddings set by design tokens',
      'optional bottom divider',
      'configurable root tag'
    ],
    ru: [
      'любое содержимое через слот по умолчанию',
      'отступы задаются дизайн-токенами',
      'необязательный разделитель снизу',
      'настраиваемый корневой тег'
    ]
  },
  render: `
    <DesignComponent v-bind="args">
      <span>Panel content</span>
    </DesignComponent>
  `,
  play: `
const panel = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(panel).toBeInTheDocument()
await expect(panel?.tagName).toBe('DIV')
await expect(panel).not.toHaveClass('design-component--divider')
await expect(panel).toHaveTextContent('Panel content')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'PanelDivider',
      name: {
        en: 'Divider',
        ru: 'Разделитель'
      },
      propsName: ['divider'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent divider>
            <span>Toolbar</span>
          </DesignComponent>
          <DesignComponent divider>
            <span>Filters</span>
          </DesignComponent>
          <DesignComponent>
            <span>Content</span>
          </DesignComponent>
        </div>
      `,
      play: `
const panels = canvasElement.querySelectorAll('.design-component')
await expect(panels.length).toBe(3)
await expect(panels[0]).toHaveClass('design-component--divider')
await expect(panels[1]).toHaveClass('design-component--divider')
await expect(panels[2]).not.toHaveClass('design-component--divider')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'PanelTestTagAndSlot',
      name: {
        en: 'Test: Root tag, divider combinations, attribute merging and slot',
        ru: 'Тест: Корневой тег, комбинации divider, слияние атрибутов и слот'
      },
      propsName: ['tag', 'divider'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">header + divider=false + attrs</div>
            <DesignComponent
              tag="header"
              :divider="false"
              aria-label="Toolbar"
              class="custom-panel-class"
              style="min-height: 24px;"
              data-testid="panel-header"
            >
              <button type="button" class="wiki-storybook-button">First</button>
              <button type="button" class="wiki-storybook-button">Second</button>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + divider</div>
            <DesignComponent tag="section" divider data-testid="panel-section-divider">
              <span>Section content</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <DesignComponent tag="" data-testid="panel-empty-tag">
              <span>Empty tag fallback</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <DesignComponent tag="   " data-testid="panel-blank-tag">
              <span>Blank tag fallback</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">trimmed footer + divider</div>
            <DesignComponent tag=" footer " divider data-testid="panel-trimmed-tag">
              <span>Trimmed footer</span>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty slot</div>
            <DesignComponent data-testid="panel-empty-slot"/>
          </div>
        </div>
      `,
      play: `
const headerPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-header"]')
await expect(headerPanel?.tagName).toBe('HEADER')
await expect(headerPanel?.children.length).toBe(2)
await expect(headerPanel).toHaveAttribute('aria-label', 'Toolbar')
await expect(headerPanel).toHaveClass('design-component')
await expect(headerPanel).toHaveClass('custom-panel-class')
await expect(headerPanel?.style.minHeight).toBe('24px')
await expect(headerPanel).not.toHaveClass('design-component--divider')

const sectionPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-section-divider"]')
await expect(sectionPanel?.tagName).toBe('SECTION')
await expect(sectionPanel).toHaveClass('design-component--divider')
await expect(sectionPanel).toHaveTextContent('Section content')

const emptyTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-tag"]')
await expect(emptyTagPanel?.tagName).toBe('DIV')
await expect(emptyTagPanel).not.toHaveClass('design-component--divider')

const blankTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-blank-tag"]')
await expect(blankTagPanel?.tagName).toBe('DIV')
await expect(blankTagPanel).not.toHaveClass('design-component--divider')

const trimmedTagPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-trimmed-tag"]')
await expect(trimmedTagPanel?.tagName).toBe('FOOTER')
await expect(trimmedTagPanel).toHaveClass('design-component--divider')

const emptySlotPanel = canvasElement.querySelector<HTMLElement>('[data-testid="panel-empty-slot"]')
await expect(emptySlotPanel?.tagName).toBe('DIV')
await expect(emptySlotPanel?.textContent?.trim()).toBe('')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Panel'} type={'panel'}/>

<StorybookDescriptions componentName={'Panel'} type={'divider'}/>
<Canvas of={Component.PanelDivider}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args">
    <span>Panel content</span>
  </DesignComponent>
</div>
    `,
    description: `
A padded container that renders its default slot inside a single root element. Supports a bottom divider and a configurable root tag. Arrange the content yourself.
    `
  }
}
