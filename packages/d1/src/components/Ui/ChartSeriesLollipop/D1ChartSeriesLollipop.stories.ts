import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesLollipop from './D1ChartSeriesLollipop.vue'
import { ChartSeriesLollipopWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesLollipop',
  component: D1ChartSeriesLollipop,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesLollipopWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesLollipopWikiStorybook.getWiki(),
  args: ChartSeriesLollipopWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesLollipop>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesLollipop: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesLollipop },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesLollipop
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 35 }, { x: 1, y: 78 }, { x: 2, y: 52 }, { x: 3, y: 90 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesLollipop')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesLollipop__stem').length).toBe(4)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesLollipopTestDumbbell: Story = {
  name: 'Тест: Диапазоны dumbbell и фокус',
  render: () => ({
    components: { D1ChartSeriesLollipop },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">dumbbell</div>
            <D1ChartSeriesLollipop
              data-testid="lollipop-test"
              :width="240"
              :height="140"
              :focus-index="0"
              point-style="tinted"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [20, 65] }, { x: 1, y: [35, 85] }, { x: 2, y: [15, 50] }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="lollipop-test"]')
    await expect(element?.querySelectorAll('.d1-chartSeriesLollipop__stem').length).toBe(3)
    await expect(element?.querySelectorAll('.d1-chartSeriesLollipop__point--start').length).toBe(3)
    await expect(element?.querySelectorAll('.d1-chartSeriesLollipop__point').length).toBe(6)
  }
}
// :story-items [!] System label / Системная метка
