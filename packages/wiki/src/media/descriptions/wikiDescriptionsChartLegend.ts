import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartLegend component properties
 *
 * Описания свойств компонента ChartLegend
 */
export const wikiDescriptionsChartLegend: StorybookComponentsDescriptionItem = {
  name: 'ChartLegend',
  description: {
    en: 'Accessible series legend list with native keyboard-operable buttons, palettes, custom slot, and select event',
    ru: 'Доступный список легенды серий с нативными кнопками, палитрами, пользовательским слотом и событием select'
  },
  possibilities: {
    en: [
      'semantic list markup with native button controls',
      'explicit legend items or automatic inheritance from Chart context',
      'per-item palette classes and variant modifiers',
      'custom item scoped slot',
      'select event emitted on click or keyboard activation'
    ],
    ru: [
      'семантический список с нативными кнопками',
      'явные элементы items или наследование из контекста Chart',
      'классы палитры и модификаторы вариантов для каждого элемента',
      'пользовательский слот item',
      'событие select при клике или активации с клавиатуры'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { ChartLegendItem } from \'@dxtmisha/constructor/ChartLegend\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :items="args.items ?? [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'list')
const buttons = component?.querySelectorAll('button[type="button"]')
await expect(buttons?.length).toBeGreaterThan(0)
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartLegendItemsAndPalettes',
      name: {
        en: 'Items and palettes',
        ru: 'Элементы и палитры'
      },
      propsName: ['items', 'ariaLabel'],
      setup: `
      const legendItems: ChartLegendItem[] = [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'cost', label: 'Cost', palette: 'red', variant: 'subtle' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]
      return { legendItems }
      `,
      template: `
        <DesignComponent
          data-testid="legend-items"
          aria-label="Financial metrics"
          :items="legendItems"
        />
      `,
      play: `
const legend = canvasElement.querySelector('[data-testid="legend-items"]')
await expect(legend).toHaveAttribute('aria-label', 'Financial metrics')
await expect(legend?.querySelectorAll('li[role="listitem"]').length).toBe(3)
await expect(legend?.querySelectorAll('button[type="button"]').length).toBe(3)
      `
    },
    {
      id: 'ChartLegendCustomSlot',
      name: {
        en: 'Custom item slot',
        ru: 'Пользовательский слот элемента'
      },
      propsName: ['items'],
      setup: `
      const slotItems: ChartLegendItem[] = [
        { name: 'alpha', label: 'Alpha', palette: 'indigo' },
        { name: 'beta', label: 'Beta', palette: 'teal' }
      ]
      return { slotItems }
      `,
      template: `
        <DesignComponent
          data-testid="legend-custom-slot"
          :items="slotItems"
        >
          <template #item="{ item, index }">
            <span class="custom-legend-entry">{{ index + 1 }}. {{ item.label }}</span>
          </template>
        </DesignComponent>
      `,
      play: `
const entries = canvasElement.querySelectorAll('[data-testid="legend-custom-slot"] .custom-legend-entry')
await expect(entries.length).toBe(2)
await expect(entries[0]).toHaveTextContent('1. Alpha')
await expect(entries[1]).toHaveTextContent('2. Beta')
      `
    },
    {
      id: 'ChartLegendEventSelect',
      name: {
        en: 'Select event',
        ru: 'Событие select'
      },
      propsName: ['items'],
      setup: `
      const selectedLabel = ref('none')
      const eventItems: ChartLegendItem[] = [
        { name: 'sales', label: 'Sales', palette: 'blue' },
        { name: 'margin', label: 'Margin', palette: 'teal' }
      ]
      const onSelect = (entry: ChartLegendItem) => {
        selectedLabel.value = entry.label
      }
      return { selectedLabel, eventItems, onSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="legend-event"
            :items="eventItems"
            @select="onSelect"
          />
          <div class="wiki-storybook-card" data-testid="legend-selected">{{ selectedLabel }}</div>
        </div>
      `,
      play: `
const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('[data-testid="legend-event"] button[type="button"]')
const output = canvasElement.querySelector('[data-testid="legend-selected"]')
await step('Select second legend item', async () => {
  await userEvent.click(buttons[1])
})
await expect(output).toHaveTextContent('Margin')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartLegendTestKeyboardAndBoundaries',
      name: {
        en: 'Test: Duplicate names and empty list',
        ru: 'Тест: Повторяющиеся имена и пустой список'
      },
      propsName: ['items', 'ariaLabel'],
      setup: `
      const duplicateItems: ChartLegendItem[] = [
        { name: 'dup', label: 'First', palette: 'blue' },
        { name: 'dup', label: 'Second', palette: 'red' }
      ]
      return { duplicateItems }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            data-testid="legend-test-dup"
            aria-label="Duplicate legend"
            :items="duplicateItems"
          />
          <DesignComponent
            data-testid="legend-test-empty"
            aria-label="Empty legend"
            :items="[]"
          />
        </div>
      `,
      play: `
const dupButtons = canvasElement.querySelectorAll('[data-testid="legend-test-dup"] button[type="button"]')
const emptyItems = canvasElement.querySelectorAll('[data-testid="legend-test-empty"] li')
await expect(dupButtons.length).toBe(2)
await expect(emptyItems.length).toBe(0)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartLegend'} type={'chartLegend'}/>

<StorybookDescriptions componentName={'ChartLegend'} type={'itemsAndPalettes'}/>
<Canvas of={Component.ChartLegendItemsAndPalettes}/>
    `,
    slots: `
<StorybookDescriptions componentName={'ChartLegend'} type={'customSlot'}/>
<Canvas of={Component.ChartLegendCustomSlot}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChartLegend'} type={'event.select'}/>
<Canvas of={Component.ChartLegendEventSelect}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent
    v-bind="args"
    aria-label="Chart legend"
    :items="[
      { name: 'a', label: 'Series A', palette: 'blue' },
      { name: 'b', label: 'Series B', palette: 'green' }
    ]"
  />
</div>
    `,
    description: 'Accessible list legend (role="list") with native button controls per entry, emitting select on click or keyboard activation. Supports items, ariaLabel, palette classes, and item slot.'
  }
}
