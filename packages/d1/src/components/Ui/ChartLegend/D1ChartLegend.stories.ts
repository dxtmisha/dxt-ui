import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartLegend from './D1ChartLegend.vue'
import { ChartLegendWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChartLegendItem } from '@dxtmisha/constructor/ChartLegend'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartLegend',
  component: D1ChartLegend,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartLegendWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartLegendWikiStorybook.getWiki(),
  args: ChartLegendWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartLegend>

export default meta

type Story = StoryObj<typeof meta>

export const ChartLegend: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartLegend },
    setup: () => ({ args }),
    template: `
      <D1ChartLegend
      v-bind="args"
      :items="args.items ?? [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartLegend')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'list')
    const buttons = component?.querySelectorAll('button[type="button"]')
    await expect(buttons?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartLegendItemsAndPalettes: Story = {
  name: 'Элементы и палитры',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const legendItems: ChartLegendItem[] = [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'cost', label: 'Cost', palette: 'red', variant: 'subtle' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]
      return { legendItems }
    },
    template: `
        
        <D1ChartLegend
          data-testid="legend-items"
          aria-label="Financial metrics"
          :items="legendItems"
        />
      
    `
  }),
  play: async ({ canvasElement }) => {
    const legend = canvasElement.querySelector('[data-testid="legend-items"]')
    await expect(legend).toHaveAttribute('aria-label', 'Financial metrics')
    await expect(legend?.querySelectorAll('li[role="listitem"]').length).toBe(3)
    await expect(legend?.querySelectorAll('button[type="button"]').length).toBe(3)
  }
}
export const ChartLegendCustomSlot: Story = {
  name: 'Пользовательский слот элемента',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const slotItems: ChartLegendItem[] = [
        { name: 'alpha', label: 'Alpha', palette: 'indigo' },
        { name: 'beta', label: 'Beta', palette: 'teal' }
      ]
      return { slotItems }
    },
    template: `
        
        <D1ChartLegend
          data-testid="legend-custom-slot"
          :items="slotItems"
        >
          <template #item="{ item, index }">
            <span class="custom-legend-entry">{{ index + 1 }}. {{ item.label }}</span>
          </template>
        </D1ChartLegend>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-testid="legend-custom-slot"] .custom-legend-entry')
    await expect(entries.length).toBe(2)
    await expect(entries[0]).toHaveTextContent('1. Alpha')
    await expect(entries[1]).toHaveTextContent('2. Beta')
  }
}
export const ChartLegendEventSelect: Story = {
  name: 'Событие select',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const selectedLabel = ref('none')
      const eventItems: ChartLegendItem[] = [
        { name: 'sales', label: 'Sales', palette: 'blue' },
        { name: 'margin', label: 'Margin', palette: 'teal' }
      ]
      const onSelect = (entry: ChartLegendItem) => {
        selectedLabel.value = entry.label
      }
      return { selectedLabel, eventItems, onSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChartLegend
            data-testid="legend-event"
            :items="eventItems"
            @select="onSelect"
          />
          <div class="wiki-storybook-card" data-testid="legend-selected">{{ selectedLabel }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('[data-testid="legend-event"] button[type="button"]')
    const output = canvasElement.querySelector('[data-testid="legend-selected"]')
    await step('Select second legend item', async () => {
      await userEvent.click(buttons[1])
    })
    await expect(output).toHaveTextContent('Margin')
  }
}
export const ChartLegendTestKeyboardAndBoundaries: Story = {
  name: 'Тест: Повторяющиеся имена и пустой список',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const duplicateItems: ChartLegendItem[] = [
        { name: 'dup', label: 'First', palette: 'blue' },
        { name: 'dup', label: 'Second', palette: 'red' }
      ]
      return { duplicateItems }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <D1ChartLegend
            data-testid="legend-test-dup"
            aria-label="Duplicate legend"
            :items="duplicateItems"
          />
          <D1ChartLegend
            data-testid="legend-test-empty"
            aria-label="Empty legend"
            :items="[]"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const dupButtons = canvasElement.querySelectorAll('[data-testid="legend-test-dup"] button[type="button"]')
    const emptyItems = canvasElement.querySelectorAll('[data-testid="legend-test-empty"] li')
    await expect(dupButtons.length).toBe(2)
    await expect(emptyItems.length).toBe(0)
  }
}
// :story-items [!] System label / Системная метка
