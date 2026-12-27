import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartReferenceLine from './D1ChartReferenceLine.vue'
import { ChartReferenceLineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartReferenceLine',
  component: D1ChartReferenceLine,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartReferenceLineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartReferenceLineWikiStorybook.getWiki(),
  args: ChartReferenceLineWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartReferenceLine>

export default meta

type Story = StoryObj<typeof meta>

export const ChartReferenceLine: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartReferenceLine },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartReferenceLine
        v-bind="args"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 60, label: 'Target' }]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartReferenceLine')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const items = component?.querySelectorAll('.d1-chartReferenceLine__item')
    await expect(items?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartReferenceLineStyle: Story = {
  name: 'Стиль линии',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartReferenceLine
              data-testid="ref-style-solid"
              line-style="solid"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Solid' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dashed"
              line-style="dashed"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dashed' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dotted"
              line-style="dotted"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dotted' }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="ref-style-solid"]')).toHaveClass('d1-chartReferenceLine--lineStyle--solid')
    await expect(canvasElement.querySelector('[data-testid="ref-style-dashed"]')).toHaveClass('d1-chartReferenceLine--lineStyle--dashed')
    await expect(canvasElement.querySelector('[data-testid="ref-style-dotted"]')).toHaveClass('d1-chartReferenceLine--lineStyle--dotted')
  }
}
export const ChartReferenceLineLabels: Story = {
  name: 'Подписи порогов',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: true</div>
            <D1ChartReferenceLine
              data-testid="ref-label-on"
              :show-label="true"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Limit' }, { x: 0, y: 20, label: 0 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: false</div>
            <D1ChartReferenceLine
              data-testid="ref-label-off"
              :show-label="false"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Hidden' }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const labelOn = canvasElement.querySelector('[data-testid="ref-label-on"]')
    const labelOff = canvasElement.querySelector('[data-testid="ref-label-off"]')
    await expect(labelOn?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(2)
    await expect(labelOn?.textContent).toContain('0')
    await expect(labelOff?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(0)
  }
}
export const ChartReferenceLineTestScaleAndBoundaries: Story = {
  name: 'Тест: Пустые подписи, name, label и параметры шкалы',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty label suppressed</div>
            <D1ChartReferenceLine
              data-testid="ref-test-boundary"
              name="sla"
              label="SLA"
              palette="warning"
              direction="x"
              :width="320"
              :height="140"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :tick-count-x="2"
              :tick-count-y="2"
              stacked-x
              stacked-y
              :data="[{ x: 0, y: 50, label: '' }, { x: 0, y: 80, label: 'Max' }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="ref-test-boundary"]')
    await expect(component?.querySelectorAll('.d1-chartReferenceLine__item').length).toBe(2)
    await expect(component?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(1)
    await expect(component?.querySelector('.d1-chartReferenceLine__label')?.textContent).toBe('Max')
  }
}
// :story-items [!] System label / Системная метка
