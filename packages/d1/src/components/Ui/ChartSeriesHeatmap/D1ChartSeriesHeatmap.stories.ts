import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesHeatmap from './D1ChartSeriesHeatmap.vue'
import { ChartSeriesHeatmapWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesHeatmap',
  component: D1ChartSeriesHeatmap,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesHeatmapWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesHeatmapWikiStorybook.getWiki(),
  args: ChartSeriesHeatmapWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesHeatmap>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesHeatmap: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesHeatmap },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesHeatmap
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? -0.5"
        :max-x="args.maxX ?? 2.5"
        :min-y="args.minY ?? -0.5"
        :max-y="args.maxY ?? 1.5"
        :data="args.data ?? [{ x: 0, y: 0, value: 15 }, { x: 1, y: 0, value: 55 }, { x: 2, y: 0, value: 90 }, { x: 0, y: 1, value: 80 }, { x: 1, y: 1, value: 35 }, { x: 2, y: 1, value: 65 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesHeatmap')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesHeatmap__cell').length).toBe(6)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesHeatmapTestFocusAndLabels: Story = {
  name: 'Тест: Фокус и подписи значений',
  render: () => ({
    components: { D1ChartSeriesHeatmap },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">focus + labels</div>
            <D1ChartSeriesHeatmap
              data-testid="heatmap-test"
              :width="240"
              :height="140"
              :focus-index="1"
              colored-label
              label-visibility="all"
              :min-x="-0.5"
              :max-x="1.5"
              :min-y="-0.5"
              :max-y="1.5"
              :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 85 }, { x: 0, y: 1, value: 45 }, { x: 1, y: 1, value: 65 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="heatmap-test"]')
    const cells = element?.querySelectorAll('.d1-chartSeriesHeatmap__cell')
    await expect(cells?.length).toBe(4)
    await expect(cells?.[1]).toHaveClass('d1-chartSeriesHeatmap__cell--focus')
    await expect(element?.querySelectorAll('.d1-chartSeriesHeatmap__label').length).toBe(4)
  }
}
// :story-items [!] System label / Системная метка
