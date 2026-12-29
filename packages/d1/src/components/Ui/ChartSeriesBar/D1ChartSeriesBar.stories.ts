import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartSeriesBar from './D1ChartSeriesBar.vue'
import { ChartSeriesBarWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartSeriesBar',
  component: D1ChartSeriesBar,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartSeriesBarWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartSeriesBarWikiStorybook.getWiki(),
  args: ChartSeriesBarWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartSeriesBar>

export default meta

type Story = StoryObj<typeof meta>

export const ChartSeriesBar: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesBar },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBar
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 4"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesBar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const bars = component?.querySelectorAll('.d1-chartSeriesBar__item')
    await expect(bars?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartSeriesBarDirection: Story = {
  name: 'Направление столбцов',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-x"
              direction="x"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-y"
              direction="y"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="4"
              :data="[{ x: 30, y: 1 }, { x: 80, y: 2 }, { x: 50, y: 3 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="bar-dir-x"]')).toHaveClass('d1-chartSeriesBar--direction--x')
    await expect(canvasElement.querySelector('[data-testid="bar-dir-y"]')).toHaveClass('d1-chartSeriesBar--direction--y')
  }
}
export const ChartSeriesBarVariants: Story = {
  name: 'Стили заливки столбцов',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled</div>
            <D1ChartSeriesBar
              data-testid="bar-style-filled"
              bar-style="filled"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted</div>
            <D1ChartSeriesBar
              data-testid="bar-style-tinted"
              bar-style="tinted"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesBar
              data-testid="bar-style-gradient"
              bar-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="bar-style-filled"]')).toHaveClass('d1-chartSeriesBar--barStyle--filled')
    await expect(canvasElement.querySelector('[data-testid="bar-style-tinted"]')).toHaveClass('d1-chartSeriesBar--barStyle--tinted')
    const gradient = canvasElement.querySelector('[data-testid="bar-style-gradient"]')
    await expect(gradient).toHaveClass('d1-chartSeriesBar--barStyle--gradient')
    await expect(gradient?.querySelector('linearGradient')).toBeInTheDocument()
  }
}
export const ChartSeriesBarConnectorsAndFloating: Story = {
  name: 'Соединители и плавающие столбцы',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showConnectors</div>
            <D1ChartSeriesBar
              data-testid="bar-connectors"
              show-connectors
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">floating</div>
            <D1ChartSeriesBar
              data-testid="bar-floating"
              floating
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="bar-connectors"] .d1-chartSeriesBar__connector').length).toBe(2)
    await expect(canvasElement.querySelector('[data-testid="bar-floating"]')).toHaveClass('d1-chartSeriesBar--floating')
  }
}
export const ChartSeriesBarLabels: Story = {
  name: 'Подписи значений',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge + coloredLabel: true</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-edge"
              label-visibility="edge"
              :colored-label="true"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + coloredLabel: false</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-none"
              label-visibility="none"
              :colored-label="false"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const edge = canvasElement.querySelector('[data-testid="bar-labels-edge"]')
    const none = canvasElement.querySelector('[data-testid="bar-labels-none"]')
    await expect(edge).toHaveClass('d1-chartSeriesBar--coloredLabel')
    await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
    await expect(none).not.toHaveClass('d1-chartSeriesBar--coloredLabel')
    await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
  }
}
export const ChartSeriesBarTestRangesAndNegative: Story = {
  name: 'Тест: Отрицательные значения, диапазоны, overlaid и maxSize',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">negative + range + focus</div>
            <D1ChartSeriesBar
              data-testid="bar-test-range"
              name="delta"
              label="Delta"
              palette="teal"
              :max-size="24"
              overlaid
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="4"
              :min-y="-50"
              :max-y="50"
              :data="[{ x: 1, y: 25 }, { x: 2, y: -25 }, { x: 3, y: [-10, 40] }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="bar-test-range"]')
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--negative').length).toBe(1)
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--minMax').length).toBe(1)
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--focus').length).toBe(1)
  }
}
export const ChartSeriesBarTestBoundariesAndFocus: Story = {
  name: 'Тест: Автономный режим без width/height рендерит 1:1 столбцы и соединители без viewBox',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesBar
              data-testid="bar-test-standalone"
              show-connectors
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 50, y: 60 }, { x: 100, y: 40 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="bar-test-standalone"]')
    await expect(component?.querySelector('svg')).not.toHaveAttribute('viewBox')
    await expect(component?.querySelectorAll('rect.d1-chartSeriesBar__connector').length).toBe(2)
    await expect(component?.querySelectorAll('rect.d1-chartSeriesBar__item').length).toBe(3)
  }
}
// :story-items [!] System label / Системная метка
