import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartAxis from './D1ChartAxis.vue'
import { ChartAxisWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartAxis',
  component: D1ChartAxis,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartAxisWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartAxisWikiStorybook.getWiki(),
  args: ChartAxisWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartAxis>

export default meta

type Story = StoryObj<typeof meta>

export const ChartAxis: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartAxis },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 120px; padding: 16px;">
      <D1ChartAxis
        v-bind="args"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :tick-count-x="args.tickCountX ?? 5"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartAxis')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const items = component?.querySelectorAll('.d1-chartAxis__item')
    await expect(items?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartAxisDirection: Story = {
  name: 'Направление оси',
  render: () => ({
    components: { D1ChartAxis },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: x</div>
            <D1ChartAxis
              data-testid="axis-direction-x"
              axis="x"
              :min-x="0"
              :max-x="100"
              :tick-count-x="5"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: y</div>
            <D1ChartAxis
              data-testid="axis-direction-y"
              axis="y"
              :min-y="0"
              :max-y="100"
              :tick-count-y="4"
              style="height: 100%;"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const axisX = canvasElement.querySelector('[data-testid="axis-direction-x"]')
    const axisY = canvasElement.querySelector('[data-testid="axis-direction-y"]')

    await expect(axisX).toHaveClass('d1-chartAxis--axis--x')
    await expect(axisY).toHaveClass('d1-chartAxis--axis--y')
    await expect(axisX?.querySelectorAll('.d1-chartAxis__item').length).toBe(5)
    await expect(axisY?.querySelectorAll('.d1-chartAxis__item').length).toBe(4)
    await expect(axisY?.textContent).toMatch(/33[.,]3/)
    await expect(axisY?.textContent).toMatch(/66[.,]7/)
  }
}
export const ChartAxisCustomItems: Story = {
  name: 'Пользовательские элементы',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const axisItems = [
        { key: 'zero', label: 0, position: '0%', priority: true },
        { key: 'hidden-null', label: null, position: '25%' },
        { key: 'hidden-empty', label: '', position: '35%' },
        { key: 'middle', label: 'Mid', labelShort: 'M', position: '50%' },
        { key: 'end', label: 'May', labelShort: 'M', labelSecondary: '2026', position: '100%', priority: true }
      ]
      return { axisItems }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">explicit items (0, short, secondary)</div>
            <D1ChartAxis
              data-testid="axis-custom-items"
              axis="x"
              :items="axisItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const axis = canvasElement.querySelector('[data-testid="axis-custom-items"]')
    const items = axis?.querySelectorAll('.d1-chartAxis__item')
    await expect(items?.length).toBe(3)
    await expect(items?.[0]?.querySelector('.d1-chartAxis__value .d1-chartAxis__label')?.textContent).toBe('0')
    await expect(items?.[2]?.querySelector('.d1-chartAxis__secondary')?.textContent).toBe('2026')
    await expect(items?.[2]?.querySelector('.d1-chartAxis__value')).toHaveAttribute('data-chart-label-priority', 'true')
  }
}
export const ChartAxisTestScaleAndGridLines: Story = {
  name: 'Тест: Границы шкалы, отступы, stacked и пользовательские gridLines',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const customGridLines = [
        { name: 'target', y: 50, label: 'Target', labelSecondary: 'Goal' },
        { name: 'hidden', y: 75, label: 'Hidden', showLabel: false }
      ]
      return { customGridLines }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis=y + gridLines + padding</div>
            <D1ChartAxis
              data-testid="axis-test-grid"
              axis="y"
              direction="x"
              :width="300"
              :height="160"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="5"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
              :grid-lines="customGridLines"
              style="height: 100%;"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const axis = canvasElement.querySelector('[data-testid="axis-test-grid"]')
    const text = axis?.textContent ?? ''
    await expect(axis).toHaveClass('d1-chartAxis--axis--y')
    await expect(text).toContain('Target')
    await expect(text).toContain('Goal')
    await expect(text).not.toContain('Hidden')
  }
}
export const ChartAxisTestBoundariesAndPriority: Story = {
  name: 'Тест: Крайний paddingX=50 и дедупликация повторяющихся ключей',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const duplicateItems = [
        { key: 'dup', label: 0, position: '0%', priority: true },
        { key: 'dup', label: 100, position: '100%' }
      ]
      return { duplicateItems }
    },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">paddingX=50 ticks</div>
            <D1ChartAxis
              data-testid="axis-test-pad50"
              axis="x"
              :min-x="0"
              :max-x="100"
              :padding-x="50"
              :tick-count-x="4"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">duplicate keys</div>
            <D1ChartAxis
              data-testid="axis-test-dup"
              axis="x"
              :items="duplicateItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const pad50 = canvasElement.querySelector('[data-testid="axis-test-pad50"]')
    const dup = canvasElement.querySelector('[data-testid="axis-test-dup"]')
    await expect(pad50?.querySelectorAll('.d1-chartAxis__item').length).toBe(4)
    await expect(dup?.querySelectorAll('.d1-chartAxis__item').length).toBe(2)
  }
}
// :story-items [!] System label / Системная метка
