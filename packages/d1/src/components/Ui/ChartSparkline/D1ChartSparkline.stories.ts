import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSparkline from './D1ChartSparkline.vue'
import { ChartSparklineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSparkline',
  component: D1ChartSparkline,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSparklineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSparklineWikiStorybook.getWiki(),
  args: ChartSparklineWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSparkline>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSparkline: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSparkline },
    setup: () => ({ args }),
    template: `
      <D1ChartSparkline
      v-bind="args"
      aria-label="Trend sparkline"
      :data="args.data ?? [12, 18, 15, 24, 21, 32, 29, 38]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSparkline')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'img')
    await expect(component?.querySelector('.d1-chartSparkline__path')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSparklineVariants: Story = {
  name: 'Варианты (line, area, bar)',
  render: () => ({
    components: { D1ChartSparkline },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">line</div>
            <D1ChartSparkline
              data-testid="sparkline-line"
              aria-label="Line sparkline"
              variant="line"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">area</div>
            <D1ChartSparkline
              data-testid="sparkline-area"
              aria-label="Area sparkline"
              variant="area"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar</div>
            <D1ChartSparkline
              data-testid="sparkline-bar"
              aria-label="Bar sparkline"
              variant="bar"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const lineElement = canvasElement.querySelector('[data-testid="sparkline-line"]')
    const areaElement = canvasElement.querySelector('[data-testid="sparkline-area"]')
    const barElement = canvasElement.querySelector('[data-testid="sparkline-bar"]')
    await expect(lineElement?.querySelector('.d1-chartSparkline__path')).toBeInTheDocument()
    await expect(areaElement?.querySelector('.d1-chartSparkline__area')).toBeInTheDocument()
    await expect(barElement?.querySelectorAll('.d1-chartSparkline__bar').length).toBe(6)
  }
}
export const ChartSparklineCurvesAndStyles: Story = {
  name: 'Кривые, стили линии и размеры',
  render: () => ({
    components: { D1ChartSparkline },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">linear + dashed + sm</div>
            <D1ChartSparkline
              data-testid="sparkline-linear"
              aria-label="Linear dashed sparkline"
              curve="linear"
              line-style="dashed"
              size="sm"
              :data="[5, 14, 9, 22, 18]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">step + dotted + lg + minMax</div>
            <D1ChartSparkline
              data-testid="sparkline-stepped"
              aria-label="Step dotted sparkline"
              curve="step"
              line-style="dotted"
              size="lg"
              show-min-max
              :data="[5, 14, 9, 22, 18]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const linearElement = canvasElement.querySelector('[data-testid="sparkline-linear"]')
    const steppedElement = canvasElement.querySelector('[data-testid="sparkline-stepped"]')
    await expect(linearElement).toHaveClass('d1-chartSparkline--lineStyle--dashed')
    await expect(linearElement).toHaveClass('d1-chartSparkline--size--sm')
    await expect(steppedElement).toHaveClass('d1-chartSparkline--lineStyle--dotted')
    await expect(steppedElement).toHaveClass('d1-chartSparkline--size--lg')
    await expect(steppedElement?.querySelectorAll('.d1-chartSparkline__point').length).toBe(3)
  }
}
export const ChartSparklineTestEmptyAndSkeleton: Story = {
  name: 'Тест: Пустое состояние, границы min/max и классы скелетона',
  render: () => ({
    components: { D1ChartSparkline },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartSparkline
              data-testid="sparkline-empty"
              aria-label="Empty sparkline"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bounds + no end point</div>
            <D1ChartSparkline
              data-testid="sparkline-bounds"
              aria-label="Bounded sparkline"
              :min="0"
              :max="100"
              :show-end-point="false"
              is-skeleton
              :data="[20, 50, 80]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="sparkline-empty"]')
    const boundedElement = canvasElement.querySelector('[data-testid="sparkline-bounds"]')
    await expect(emptyElement).toHaveClass('d1-chartSparkline--empty')
    await expect(emptyElement?.querySelector('.d1-chartSparkline__emptyLine')).toBeInTheDocument()
    await expect(boundedElement?.querySelectorAll('.d1-chartSparkline__point').length).toBe(0)
  }
}
// :story-items [!] System label / Системная метка
