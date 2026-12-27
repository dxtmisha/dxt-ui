import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartTooltip from './D1ChartTooltip.vue'
import { ChartTooltipWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import type { ChartTooltipItem } from '@dxtmisha/constructor/ChartTooltip'
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartTooltip',
  component: D1ChartTooltip,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartTooltipWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartTooltipWikiStorybook.getWiki(),
  args: ChartTooltipWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartTooltip>

export default meta

type Story = StoryObj<typeof meta>

export const ChartTooltip: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartTooltip },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartTooltip
        v-bind="args"
        :x="args.x ?? 160"
        :y="args.y ?? 90"
        :items="args.items ?? [{ name: 'revenue', seriesLabel: 'Revenue', label: '1,234', palette: 'blue' }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartTooltip')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'status')
    await expect(component).toHaveAttribute('aria-live', 'polite')
    await expect(component).toHaveClass('d1-chartTooltip--open')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartTooltipDirection: Story = {
  name: 'Смещение по направлению',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const sampleItems: ChartTooltipItem[] = [
        { name: 'revenue', seriesLabel: 'Revenue', label: '420', palette: 'blue' }
      ]
      return { sampleItems }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-x"
              direction="x"
              :x="140"
              :y="100"
              :items="sampleItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-y"
              direction="y"
              :x="80"
              :y="70"
              :items="sampleItems"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-dir-x"]')).toHaveClass('d1-chartTooltip--direction--x')
    await expect(canvasElement.querySelector('[data-testid="tooltip-dir-y"]')).toHaveClass('d1-chartTooltip--direction--y')
  }
}
export const ChartTooltipOpenAndDisabled: Story = {
  name: 'Видимость и отключённое состояние',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const stateItems: ChartTooltipItem[] = [
        { name: 'profit', seriesLabel: 'Profit', label: '99', palette: 'green' }
      ]
      return { stateItems }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">open: false</div>
            <D1ChartTooltip
              data-testid="tooltip-closed"
              :open="false"
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">disabled: true</div>
            <D1ChartTooltip
              data-testid="tooltip-disabled"
              :open="true"
              disabled
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const closed = canvasElement.querySelector('[data-testid="tooltip-closed"]')
    const disabled = canvasElement.querySelector('[data-testid="tooltip-disabled"]')
    await expect(closed).not.toHaveClass('d1-chartTooltip--open')
    await expect(closed?.querySelector('.d1-chartTooltip__body')).toHaveAttribute('aria-hidden', 'true')
    await expect(disabled).not.toHaveClass('d1-chartTooltip--open')
    await expect(disabled?.querySelector('.d1-chartTooltip__body')).toHaveAttribute('aria-hidden', 'true')
  }
}
export const ChartTooltipCustomSlots: Story = {
  name: 'Пользовательские слоты тела и элемента',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const slotItems: ChartTooltipItem[] = [
        { name: 'sales', seriesLabel: 'Sales', label: '550', palette: 'teal' }
      ]
      return { slotItems }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">default slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-default"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #default="{ items }">
                <span class="custom-default-tip">Items: {{ items.length }}</span>
              </template>
            </D1ChartTooltip>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">item slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-item"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #item="{ item }">
                <span class="custom-item-tip">{{ item.seriesLabel }} = {{ item.label }}</span>
              </template>
            </D1ChartTooltip>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-slot-default"] .custom-default-tip')).toHaveTextContent('Items: 1')
    await expect(canvasElement.querySelector('[data-testid="tooltip-slot-item"] .custom-item-tip')).toHaveTextContent('Sales = 550')
  }
}
export const ChartTooltipTestBoundaries: Story = {
  name: 'Тест: Неконечные координаты и пустой список',
  render: () => ({
    components: { D1ChartTooltip },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">NaN coordinate</div>
            <D1ChartTooltip
              data-testid="tooltip-test-nan"
              :x="Number.NaN"
              :y="50"
              :items="[{ name: 's1', label: '10' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty items</div>
            <D1ChartTooltip
              data-testid="tooltip-test-empty"
              :x="50"
              :y="50"
              :items="[]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-nan"]')).not.toHaveClass('d1-chartTooltip--open')
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"]')).not.toHaveClass('d1-chartTooltip--open')
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"] .d1-chartTooltip__body')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
