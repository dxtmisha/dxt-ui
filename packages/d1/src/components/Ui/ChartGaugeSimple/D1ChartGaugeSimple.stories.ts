import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartGaugeSimple from './D1ChartGaugeSimple.vue'
import { ChartGaugeSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartGaugeSimple',
  component: D1ChartGaugeSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartGaugeSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartGaugeSimpleWikiStorybook.getWiki(),
  args: ChartGaugeSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartGaugeSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartGaugeSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartGaugeSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartGaugeSimple
      v-bind="args"
      :value="args.value ?? 76"
      :target="args.target ?? 85"
      :label="args.label ?? 'CPU Load'"
      :unit="args.unit ?? '%'"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartGaugeSimple')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chartGaugeSimple__arc').length).toBe(1)
    await expect(component?.querySelector('.d1-chartGaugeSimple__centerValue')).toHaveTextContent('76%')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartGaugeSimpleTestRadialAndEmpty: Story = {
  name: 'Тест: Многокольцевые дуги и пустое состояние',
  render: () => ({
    components: { D1ChartGaugeSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">radial rings</div>
            <D1ChartGaugeSimple
              data-testid="gauge-radial"
              shape="circle"
              :data="[{ label: 'Move', value: 82, unit: '%' }, { label: 'Exercise', value: 64, unit: '%' }, { label: 'Stand', value: 91, unit: '%' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty</div>
            <D1ChartGaugeSimple
              data-testid="gauge-empty"
              text-no-data="No metrics"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const radial = canvasElement.querySelector('[data-testid="gauge-radial"]')
    const empty = canvasElement.querySelector('[data-testid="gauge-empty"]')
    await expect(radial?.querySelectorAll('.d1-chartGaugeSimple__arc').length).toBe(3)
    await expect(radial?.querySelectorAll('.d1-chartGaugeSimple__legendItem').length).toBe(3)
    await expect(empty?.querySelector('.d1-chartGaugeSimple__emptyLabel')).toHaveTextContent('No metrics')
  }
}
// :story-items [!] System label / Системная метка
