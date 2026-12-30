import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Chart from './D1Chart.vue'
import { ChartWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Chart',
  component: D1Chart,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartWikiStorybook.getWiki(),
  args: ChartWikiStorybook.getValues()
} satisfies Meta<typeof D1Chart>

export default meta

type Story = StoryObj<typeof meta>

export const Chart: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chart },
    setup: () => ({ args }),
    template: `
      <D1Chart
      v-bind="args"
      aria-label="Revenue trend"
      show-legend
      :width="520"
      :height="220"
      :data="args.data ?? [{ name: 'revenue', label: 'Revenue', type: 'line', data: [{ x: 1, y: 24 }, { x: 2, y: 52 }, { x: 3, y: 41 }, { x: 4, y: 78 }, { x: 5, y: 66 }] }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chart')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelector('.d1-chart__canvas')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-chart__legend')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesTypes: Story = {
  name: 'Композиция серий и легенда',
  render: () => ({
    components: { D1Chart },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + line + legend</div>
            <D1Chart
              data-testid="chart-combo"
              aria-label="Combined bar and line chart"
              show-legend
              :width="440"
              :height="200"
              :data="[
                { name: 'sales', label: 'Sales', type: 'bar', data: [{ x: 1, y: 35 }, { x: 2, y: 60 }, { x: 3, y: 48 }, { x: 4, y: 82 }] },
                { name: 'plan', label: 'Plan', type: 'line', data: [{ x: 1, y: 40 }, { x: 2, y: 55 }, { x: 3, y: 58 }, { x: 4, y: 75 }] }
              ]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const comboElement = canvasElement.querySelector('[data-testid="chart-combo"]')
    await expect(comboElement).toBeInTheDocument()
    await expect(comboElement?.querySelector('.d1-chart__legend')).toBeInTheDocument()
    await expect(comboElement?.querySelectorAll('svg').length).toBeGreaterThanOrEqual(2)
  }
}
export const ChartGridAndAxes: Story = {
  name: 'Сетка, оси и компактный режим',
  render: () => ({
    components: { D1Chart },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dashed y-grid + axisVisibility: y</div>
            <D1Chart
              data-testid="chart-dashed"
              aria-label="Dashed horizontal grid chart"
              axis-visibility="y"
              grid-visibility="y"
              grid-line-style="dashed"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 20 }, { x: 2, y: 65 }, { x: 3, y: 45 }, { x: 4, y: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact + no axes</div>
            <D1Chart
              data-testid="chart-compact"
              aria-label="Compact chart"
              compact
              axis-visibility="none"
              grid-visibility="none"
              :show-baseline="false"
              :width="380"
              :height="140"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 50 }, { x: 3, y: 40 }, { x: 4, y: 75 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const dashedElement = canvasElement.querySelector('[data-testid="chart-dashed"]')
    const compactElement = canvasElement.querySelector('[data-testid="chart-compact"]')
    await expect(dashedElement).toHaveClass('d1-chart--axisVisibility--y')
    await expect(dashedElement?.querySelector('.d1-chart__axisX')).toBeNull()
    await expect(dashedElement?.querySelector('.d1-chart__axisY')).toBeInTheDocument()
    await expect(compactElement).toHaveClass('d1-chart--compact')
    await expect(compactElement?.querySelector('.d1-chart__axisX')).toBeNull()
    await expect(compactElement?.querySelector('.d1-chart__axisY')).toBeNull()
  }
}
export const ChartEmptyAndSkeleton: Story = {
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1Chart, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1Chart
              data-testid="chart-empty"
              aria-label="Empty chart"
              text-no-data="No metrics available"
              :width="360"
              :height="160"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1Chart
                data-testid="chart-skeleton"
                aria-label="Loading chart"
                is-skeleton
                :width="360"
                :height="160"
                :data="[]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="chart-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="chart-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chart--empty')
    await expect(emptyElement?.querySelector('.d1-chart__emptyLabel')?.textContent).toBe('No metrics available')
    await expect(skeletonElement).toHaveClass('d1-chart--empty')
  }
}
export const ChartTestInteractiveAndOptions: Story = {
  name: 'Тест: Клавиатурная навигация, отключённое состояние, слот empty, прореживание и clientOnly',
  render: () => ({
    components: { D1Chart },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + scale + maxPoints</div>
            <D1Chart
              data-testid="chart-options"
              text-chart="Metrics chart"
              type="bar"
              point-visibility="all"
              label-visibility="edge"
              :show-tooltip="true"
              :group-tooltip="true"
              :dense-threshold="10"
              :label-collision-gap="4"
              :max-points="4"
              :tick-count-x="4"
              :tick-count-y="4"
              :tick-rounding="0.5"
              :resolution="2"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 12 }, { x: 2, y: 28 }, { x: 3, y: 19 }, { x: 4, y: 42 }, { x: 5, y: 31 }, { x: 6, y: 55 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (parent fill)</div>
            <div style="position: relative; width: 100%; height: 180px;">
              <D1Chart
                data-testid="chart-auto"
                aria-label="Auto-sized chart"
                auto
                :width="360"
                :height="160"
                :data="[{ x: 1, y: 15 }, { x: 2, y: 45 }, { x: 3, y: 35 }, { x: 4, y: 70 }]"
              />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + custom #empty + clientOnly</div>
            <D1Chart
              data-testid="chart-disabled"
              aria-label="Disabled empty chart"
              disabled
              client-only
              :width="360"
              :height="150"
              :data="[]"
            >
              <template #empty>
                <span data-testid="chart-custom-empty">No chart data</span>
              </template>
            </D1Chart>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const optionsElement = canvasElement.querySelector('[data-testid="chart-options"]')
      const autoElement = canvasElement.querySelector('[data-testid="chart-auto"]')
      const disabledElement = canvasElement.querySelector('[data-testid="chart-disabled"]')
      await expect(optionsElement).toHaveAttribute('aria-label', 'Metrics chart')
      const canvasNode = optionsElement?.querySelector<HTMLElement>('.d1-chart__canvas')
      await expect(canvasNode).toHaveAttribute('tabindex', '0')
      await expect(autoElement).toHaveClass('d1-chart--auto')
      await expect(disabledElement).toHaveClass('d1-chart--disabled')
      await expect(disabledElement).toHaveAttribute('aria-disabled', 'true')
      await expect(disabledElement?.querySelector('[data-testid="chart-custom-empty"]')?.textContent).toBe('No chart data')
    })
  }
}
// :story-items [!] System label / Системная метка
