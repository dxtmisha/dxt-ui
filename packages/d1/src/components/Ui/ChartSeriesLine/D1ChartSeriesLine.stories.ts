import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesLine from './D1ChartSeriesLine.vue'
import { ChartSeriesLineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesLine',
  component: D1ChartSeriesLine,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesLineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesLineWikiStorybook.getWiki(),
  args: ChartSeriesLineWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesLine>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesLine: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesLine },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesLine
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 10"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesLine')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelector('.d1-chartSeriesLine__path')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesLineCurveAndArea: Story = {
  name: 'Типы кривой (плавная, ломаная, ступенчатая)',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">smooth</div>
            <D1ChartSeriesLine
              data-testid="line-smooth"
              curve="smooth"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">linear</div>
            <D1ChartSeriesLine
              data-testid="line-linear"
              curve="linear"
              area-style="none"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">step</div>
            <D1ChartSeriesLine
              data-testid="line-stepped"
              curve="step"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepBefore</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-before"
              curve="stepBefore"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepAfter</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-after"
              curve="stepAfter"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const smoothElement = canvasElement.querySelector('[data-testid="line-smooth"]')
    const linearElement = canvasElement.querySelector('[data-testid="line-linear"]')
    const steppedElement = canvasElement.querySelector('[data-testid="line-stepped"]')
    const steppedBeforeElement = canvasElement.querySelector('[data-testid="line-stepped-before"]')
    const steppedAfterElement = canvasElement.querySelector('[data-testid="line-stepped-after"]')
    await expect(smoothElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('C')
    await expect(smoothElement?.querySelector('.d1-chartSeriesLine__area')).toBeInTheDocument()
    await expect(linearElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('L')
    await expect(linearElement?.querySelector('.d1-chartSeriesLine__area')).toBeNull()
    await expect(steppedElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('H')
    await expect(steppedBeforeElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('V')
    await expect(steppedAfterElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('H')
  }
}
export const ChartSeriesLineStylesAndSizes: Story = {
  name: 'Стили и толщина линии',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed + lg</div>
            <D1ChartSeriesLine
              data-testid="line-dashed-lg"
              line-style="dashed"
              line-size="lg"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted + xl + mutedStroke</div>
            <D1ChartSeriesLine
              data-testid="line-dotted-xl"
              line-style="dotted"
              line-size="xl"
              muted-stroke
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const dashed = canvasElement.querySelector('[data-testid="line-dashed-lg"]')
    const dotted = canvasElement.querySelector('[data-testid="line-dotted-xl"]')
    await expect(dashed).toHaveClass('d1-chartSeriesLine--lineStyle--dashed')
    await expect(dashed).toHaveClass('d1-chartSeriesLine--lineSize--lg')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--lineStyle--dotted')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--lineSize--xl')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--mutedStroke')
  }
}
export const ChartSeriesLineVariants: Story = {
  name: 'Стили области и видимость линии',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesLine
              data-testid="line-area-gradient"
              area-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled + showLine: false</div>
            <D1ChartSeriesLine
              data-testid="line-area-filled"
              area-style="filled"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + showLine: false (points)</div>
            <D1ChartSeriesLine
              data-testid="line-area-points"
              area-style="none"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const gradient = canvasElement.querySelector('[data-testid="line-area-gradient"]')
    const filled = canvasElement.querySelector('[data-testid="line-area-filled"]')
    const points = canvasElement.querySelector('[data-testid="line-area-points"]')
    await expect(gradient).toHaveClass('d1-chartSeriesLine--areaStyle--gradient')
    await expect(gradient?.querySelector('.d1-chartSeriesLine__path')).toBeInTheDocument()
    await expect(filled).toHaveClass('d1-chartSeriesLine--areaStyle--filled')
    await expect(filled?.querySelector('.d1-chartSeriesLine__path')).toBeNull()
    await expect(filled?.querySelector('.d1-chartSeriesLine__area')).toBeInTheDocument()
    await expect(points).toHaveClass('d1-chartSeriesLine--areaStyle--none')
    await expect(points?.querySelector('.d1-chartSeriesLine__path')).toBeNull()
    await expect(points?.querySelector('.d1-chartSeriesLine__area')).toBeNull()
    await expect(points?.querySelectorAll('circle').length).toBe(3)
  }
}
export const ChartSeriesLinePointsAndLabels: Story = {
  name: 'Точки и подписи',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge points & labels</div>
            <D1ChartSeriesLine
              data-testid="line-edge"
              point-visibility="edge"
              label-visibility="edge"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartSeriesLine
              data-testid="line-none"
              point-visibility="none"
              label-visibility="none"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const edge = canvasElement.querySelector('[data-testid="line-edge"]')
    const none = canvasElement.querySelector('[data-testid="line-none"]')
    await expect(edge?.querySelectorAll('circle').length).toBe(2)
    await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
    await expect(none?.querySelectorAll('circle').length).toBe(0)
    await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
  }
}
export const ChartSeriesLineEmptyState: Story = {
  name: 'Пустое состояние',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty data</div>
            <D1ChartSeriesLine
              data-testid="line-empty"
              :width="280"
              :height="180"
              :empty-height="28"
              :empty-inset="12"
              :data="[]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const empty = canvasElement.querySelector('[data-testid="line-empty"]')
    await expect(empty).toHaveClass('d1-chartSeriesLine--empty')
    await expect(empty?.querySelectorAll('line.d1-chartSeriesLine__empty').length).toBe(1)
  }
}
export const ChartSeriesLineTestDirectionAndGradient: Story = {
  name: 'Тест: Направление y, paletteGradient, areaStyle soft/tinted и focusIndex',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction=y + gradient + focus</div>
            <D1ChartSeriesLine
              data-testid="line-test-gradient"
              name="trend"
              label="Trend"
              direction="y"
              area-style="soft"
              :palette-gradient="['blue', 'teal']"
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="10"
              :data="[{ x: 20, y: 0 }, { x: 80, y: 5 }, { x: 40, y: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted + sm</div>
            <D1ChartSeriesLine
              data-testid="line-test-tinted"
              area-style="tinted"
              line-size="sm"
              palette="teal"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 70 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const grad = canvasElement.querySelector('[data-testid="line-test-gradient"]')
    const tinted = canvasElement.querySelector('[data-testid="line-test-tinted"]')
    await expect(grad).toHaveClass('d1-chartSeriesLine--direction--y')
    await expect(grad).toHaveClass('d1-chartSeriesLine--areaStyle--soft')
    await expect(grad?.querySelectorAll('linearGradient').length).toBe(2)
    await expect(grad?.querySelectorAll('.d1-chartSeriesLine__point--focus').length).toBe(1)
    await expect(tinted).toHaveClass('d1-chartSeriesLine--areaStyle--tinted')
    await expect(tinted).toHaveClass('d1-chartSeriesLine--lineSize--sm')
  }
}
export const ChartSeriesLineTestBoundariesAndFocus: Story = {
  name: 'Тест: Автономный режим без width/height пропускает viewBox и использует проценты для точек',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesLine
              data-testid="line-test-standalone"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :data="[{ x: 0, y: 20 }, { x: 10, y: 80 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const standalone = canvasElement.querySelector('[data-testid="line-test-standalone"]')
    const svgs = standalone?.querySelectorAll('svg')
    await expect(svgs?.[0]).not.toHaveAttribute('viewBox')
    await expect(svgs?.[1]).not.toHaveAttribute('viewBox')
    await expect(standalone?.querySelector('circle')).toHaveAttribute('cx', '0%')
  }
}
// :story-items [!] System label / Системная метка
