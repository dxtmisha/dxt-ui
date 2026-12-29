import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartRadarSimple from './D1ChartRadarSimple.vue'
import { ChartRadarSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartRadarSimple',
  component: D1ChartRadarSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartRadarSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartRadarSimpleWikiStorybook.getWiki(),
  args: ChartRadarSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartRadarSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartRadarSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartRadarSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartRadarSimple
      v-bind="args"
      :axes="args.axes ?? [{ label: 'Speed' }, { label: 'Quality' }, { label: 'UX' }, { label: 'Security' }, { label: 'Scale' }]"
      :data="args.data ?? [{ name: 'current', label: 'Current', values: [78, 86, 72, 84, 68] }, { name: 'target', label: 'Target', values: [92, 94, 88, 90, 85] }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartRadarSimple')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chartRadarSimple__series').length).toBe(2)
    await expect(component?.querySelectorAll('.d1-chartRadarSimple__axisLabel').length).toBe(5)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartRadarSimpleTestCircleGridAndEmpty: Story = {
  name: 'Тест: Круговая сетка и пустое состояние',
  render: () => ({
    components: { D1ChartRadarSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">circle grid</div>
            <D1ChartRadarSimple
              data-testid="radar-circle"
              grid-shape="circle"
              area-style="soft"
              :axes="[{ label: 'A' }, { label: 'B' }, { label: 'C' }, { label: 'D' }]"
              :data="[{ name: 's1', label: 'Profile', values: [70, 90, 60, 80] }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty</div>
            <D1ChartRadarSimple
              data-testid="radar-empty"
              :axes="[]"
              :data="[]"
              text-no-data="No radar data"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const circle = canvasElement.querySelector('[data-testid="radar-circle"]')
    const empty = canvasElement.querySelector('[data-testid="radar-empty"]')
    await expect(circle?.querySelectorAll('circle.d1-chartRadarSimple__grid').length).toBe(4)
    await expect(empty?.querySelector('.d1-chartRadarSimple__emptyLabel')).toHaveTextContent('No radar data')
  }
}
// :story-items [!] System label / Системная метка
