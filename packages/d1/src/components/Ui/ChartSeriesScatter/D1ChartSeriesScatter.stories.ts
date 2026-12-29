import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesScatter from './D1ChartSeriesScatter.vue'
import { ChartSeriesScatterWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesScatter',
  component: D1ChartSeriesScatter,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesScatterWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesScatterWikiStorybook.getWiki(),
  args: ChartSeriesScatterWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesScatter>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesScatter: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesScatter },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesScatter
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 15, y: 30, size: 12 }, { x: 45, y: 75, size: 28 }, { x: 80, y: 50, size: 18 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesScatter')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesScatter__point').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesScatterShapes: Story = {
  name: 'Формы маркеров',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">circle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-circle"
              shape="circle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">square</div>
            <D1ChartSeriesScatter
              data-testid="scatter-square"
              shape="square"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">diamond</div>
            <D1ChartSeriesScatter
              data-testid="scatter-diamond"
              shape="diamond"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">triangle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-triangle"
              shape="triangle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const circleElement = canvasElement.querySelector('[data-testid="scatter-circle"]')
    const squareElement = canvasElement.querySelector('[data-testid="scatter-square"]')
    const diamondElement = canvasElement.querySelector('[data-testid="scatter-diamond"]')
    const triangleElement = canvasElement.querySelector('[data-testid="scatter-triangle"]')
    await expect(circleElement?.querySelectorAll('circle').length).toBe(3)
    await expect(squareElement?.querySelectorAll('rect').length).toBe(3)
    await expect(diamondElement?.querySelectorAll('polygon').length).toBe(3)
    await expect(triangleElement?.querySelectorAll('polygon').length).toBe(3)
  }
}
export const ChartSeriesScatterBubbleAndStyles: Story = {
  name: 'Пузырьки и стили заливки',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-filled"
              point-style="filled"
              label-visibility="all"
              :min-point-size="10"
              :max-point-size="28"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-tinted"
              point-style="tinted"
              :min-point-size="12"
              :max-point-size="30"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">outlined</div>
            <D1ChartSeriesScatter
              data-testid="scatter-outlined"
              point-style="outlined"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35 }, { x: 50, y: 75 }, { x: 80, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const filledElement = canvasElement.querySelector('[data-testid="scatter-filled"]')
    const tintedElement = canvasElement.querySelector('[data-testid="scatter-tinted"]')
    const outlinedElement = canvasElement.querySelector('[data-testid="scatter-outlined"]')
    await expect(filledElement).toHaveClass('d1-chartSeriesScatter--pointStyle--filled')
    await expect(filledElement?.querySelectorAll('.d1-chartSeriesScatter__label').length).toBe(3)
    await expect(tintedElement).toHaveClass('d1-chartSeriesScatter--pointStyle--tinted')
    await expect(outlinedElement).toHaveClass('d1-chartSeriesScatter--pointStyle--outlined')
  }
}
export const ChartSeriesScatterTestFocusAndColoredLabel: Story = {
  name: 'Тест: Состояние фокуса, coloredLabel и pointSize',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">focus + coloredLabel</div>
            <D1ChartSeriesScatter
              data-testid="scatter-test-focus"
              :focus-index="1"
              :point-size="14"
              colored-label
              label-visibility="edge"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 15, y: 25 }, { x: 50, y: 80 }, { x: 85, y: 40 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="scatter-test-focus"]')
    await expect(element).toHaveClass('d1-chartSeriesScatter--coloredLabel')
    const points = element?.querySelectorAll('.d1-chartSeriesScatter__point')
    await expect(points?.length).toBe(3)
    await expect(points?.[1]).toHaveClass('d1-chartSeriesScatter--focus')
    await expect(element?.querySelectorAll('.d1-chartSeriesScatter__label').length).toBe(2)
  }
}
// :story-items [!] System label / Системная метка
