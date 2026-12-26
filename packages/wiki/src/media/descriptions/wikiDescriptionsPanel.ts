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
const panel = canvasElement.querySelector('.design-component')
await expect(panel).toBeInTheDocument()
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
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent divider>
            <span>First row</span>
          </DesignComponent>
          <DesignComponent divider>
            <span>Second row</span>
          </DesignComponent>
        </div>
      `,
      play: `
const panels = canvasElement.querySelectorAll('.design-component')
await expect(panels.length).toBe(2)
await expect(panels[0]).toHaveClass('design-component--divider')
await expect(panels[1]).toHaveClass('design-component--divider')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'PanelTestTagAndSlot',
      name: {
        en: 'Test: Root tag, slot content and attributes',
        ru: 'Тест: Корневой тег, содержимое слота и атрибуты'
      },
      template: `
        <DesignComponent tag="header" aria-label="Toolbar" data-testid="panel-header">
          <button type="button" class="wiki-storybook-button">First</button>
          <button type="button" class="wiki-storybook-button">Second</button>
        </DesignComponent>
      `,
      play: `
const panel = canvasElement.querySelector('[data-testid="panel-header"]')
await expect(panel?.tagName).toBe('HEADER')
await expect(panel?.children.length).toBe(2)
await expect(panel).toHaveAttribute('aria-label', 'Toolbar')
await expect(panel).not.toHaveClass('design-component--divider')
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
