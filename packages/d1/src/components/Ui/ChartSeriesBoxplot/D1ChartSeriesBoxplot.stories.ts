import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesBoxplot from './D1ChartSeriesBoxplot.vue'
import { ChartSeriesBoxplotWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesBoxplot',
  component: D1ChartSeriesBoxplot,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesBoxplotWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesBoxplotWikiStorybook.getWiki(),
  args: ChartSeriesBoxplotWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesBoxplot>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesBoxplot: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesBoxplot },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBoxplot
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 2"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }, { x: 2, min: 10, q1: 22, median: 38, q3: 54, max: 72, outliers: [4, 88] }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesBoxplot')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesBoxplot__box').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesBoxplotTestOutliersAndStyles: Story = {
  name: 'Тест: Стили ящика и выбросы',
  render: () => ({
    components: { D1ChartSeriesBoxplot },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">filled + outliers</div>
            <D1ChartSeriesBoxplot
              data-testid="boxplot-test"
              :width="240"
              :height="140"
              box-style="filled"
              show-outliers
              :min-x="0"
              :max-x="1"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, min: 15, q1: 30, median: 48, q3: 65, max: 82, outliers: [96] }, { x: 1, min: 20, q1: 35, median: 55, q3: 72, max: 88, outliers: [8] }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="boxplot-test"]')
    await expect(element).toHaveClass('d1-chartSeriesBoxplot--boxStyle--filled')
    await expect(element?.querySelectorAll('.d1-chartSeriesBoxplot__outlier').length).toBe(2)
  }
}
// :story-items [!] System label / Системная метка
