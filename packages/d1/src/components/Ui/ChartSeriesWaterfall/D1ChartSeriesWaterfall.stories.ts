import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesWaterfall from './D1ChartSeriesWaterfall.vue'
import { ChartSeriesWaterfallWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesWaterfall',
  component: D1ChartSeriesWaterfall,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesWaterfallWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesWaterfallWikiStorybook.getWiki(),
  args: ChartSeriesWaterfallWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesWaterfall>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesWaterfall: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesWaterfall },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 360px; height: 180px;">
      <D1ChartSeriesWaterfall
        v-bind="args"
        :width="args.width ?? 360"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 180"
        :data="args.data ?? [{ x: 0, y: 120 }, { x: 1, y: 45 }, { x: 2, y: -55 }, { x: 3, isTotal: true }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesWaterfall')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesWaterfall__bar').length).toBe(4)
    await expect(component?.querySelectorAll('.d1-chartSeriesWaterfall__connector').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesWaterfallTestStatusesAndLabels: Story = {
  name: 'Тест: Семантические статусы и соединители',
  render: () => ({
    components: { D1ChartSeriesWaterfall },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">waterfall</div>
            <D1ChartSeriesWaterfall
              data-testid="waterfall-test"
              :width="260"
              :height="150"
              bar-style="tinted"
              label-visibility="all"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="140"
              :data="[{ x: 0, y: 100 }, { x: 1, y: -35 }, { x: 2, isTotal: true }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="waterfall-test"]')
    const bars = element?.querySelectorAll('.d1-chartSeriesWaterfall__bar')
    await expect(bars?.length).toBe(3)
    await expect(bars?.[0]).toHaveClass('d1-chartSeriesWaterfall__bar--positive')
    await expect(bars?.[1]).toHaveClass('d1-chartSeriesWaterfall__bar--negative')
    await expect(bars?.[2]).toHaveClass('d1-chartSeriesWaterfall__bar--total')
  }
}
// :story-items [!] System label / Системная метка
