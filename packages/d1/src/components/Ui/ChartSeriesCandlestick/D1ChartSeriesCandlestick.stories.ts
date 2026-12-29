import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesCandlestick from './D1ChartSeriesCandlestick.vue'
import { ChartSeriesCandlestickWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesCandlestick',
  component: D1ChartSeriesCandlestick,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesCandlestickWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesCandlestickWikiStorybook.getWiki(),
  args: ChartSeriesCandlestickWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesCandlestick>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesCandlestick: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesCandlestick },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesCandlestick
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 85"
        :max-y="args.maxY ?? 135"
        :data="args.data ?? [{ x: 0, open: 100, high: 120, low: 95, close: 115 }, { x: 1, open: 115, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 112, low: 98, close: 102 }, { x: 3, open: 104, high: 130, low: 101, close: 126 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesCandlestick')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesCandlestick__item').length).toBe(4)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesCandlestickTestHollowAndStatuses: Story = {
  name: 'Тест: Полый стиль и статусы тренда',
  render: () => ({
    components: { D1ChartSeriesCandlestick },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">hollow</div>
            <D1ChartSeriesCandlestick
              data-testid="candlestick-test"
              :width="240"
              :height="140"
              candle-style="hollow"
              :focus-index="0"
              :min-x="0"
              :max-x="2"
              :min-y="85"
              :max-y="130"
              :data="[{ x: 0, open: 95, high: 120, low: 90, close: 115 }, { x: 1, open: 115, high: 118, low: 95, close: 100 }, { x: 2, open: 105, high: 112, low: 98, close: 105 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="candlestick-test"]')
    const items = element?.querySelectorAll('.d1-chartSeriesCandlestick__item')
    await expect(items?.length).toBe(3)
    await expect(items?.[0]).toHaveClass('d1-chartSeriesCandlestick__item--positive')
    await expect(items?.[1]).toHaveClass('d1-chartSeriesCandlestick__item--negative')
    await expect(items?.[2]).toHaveClass('d1-chartSeriesCandlestick__item--neutral')
  }
}
// :story-items [!] System label / Системная метка
