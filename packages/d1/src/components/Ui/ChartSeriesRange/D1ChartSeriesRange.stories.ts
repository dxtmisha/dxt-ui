import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesRange from './D1ChartSeriesRange.vue'
import { ChartSeriesRangeWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesRange',
  component: D1ChartSeriesRange,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesRangeWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesRangeWikiStorybook.getWiki(),
  args: ChartSeriesRangeWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesRange>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesRange: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesRange },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesRange
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: [20, 45] }, { x: 1, y: [35, 70] }, { x: 2, y: [30, 62] }, { x: 3, y: [45, 85] }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesRange')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelector('.d1-chartSeriesRange__area')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesRangeTestBoundariesAndGaps: Story = {
  name: 'Тест: Границы и обработка пропусков null',
  render: () => ({
    components: { D1ChartSeriesRange },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">boundaries + gap</div>
            <D1ChartSeriesRange
              data-testid="range-test"
              :width="240"
              :height="140"
              show-boundaries
              area-style="gradient"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [15, 35] }, { x: 1, y: [25, 55] }, { x: 2, y: null }, { x: 3, y: [35, 65] }, { x: 4, y: [40, 80] }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="range-test"]')
    await expect(element?.querySelectorAll('.d1-chartSeriesRange__boundary').length).toBe(2)
    await expect(element?.querySelector('linearGradient')).toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка
