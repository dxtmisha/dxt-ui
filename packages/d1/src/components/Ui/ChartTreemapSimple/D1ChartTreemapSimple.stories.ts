import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartTreemapSimple from './D1ChartTreemapSimple.vue'
import { ChartTreemapSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartTreemapSimple',
  component: D1ChartTreemapSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartTreemapSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartTreemapSimpleWikiStorybook.getWiki(),
  args: ChartTreemapSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartTreemapSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartTreemapSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartTreemapSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartTreemapSimple
      v-bind="args"
      :data="args.data ?? [{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }, { label: 'Observability', value: 85 }, { label: 'Security', value: 65 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartTreemapSimple')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chartTreemapSimple__tile').length).toBe(5)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartTreemapSimpleTestEmpty: Story = {
  name: 'Тест: Пустое состояние и выбор',
  render: () => ({
    components: { D1ChartTreemapSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">active tile</div>
            <D1ChartTreemapSimple
              data-testid="treemap-active"
              :active-index="0"
              :data="[{ label: 'Core', value: 60 }, { label: 'Edge', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">empty</div>
            <D1ChartTreemapSimple
              data-testid="treemap-empty"
              :data="[]"
              text-no-data="No tiles"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const active = canvasElement.querySelector('[data-testid="treemap-active"]')
    const empty = canvasElement.querySelector('[data-testid="treemap-empty"]')
    const tiles = active?.querySelectorAll('.d1-chartTreemapSimple__tile')
    await expect(tiles?.length).toBe(2)
    await expect(tiles?.[0]).toHaveClass('d1-chartTreemapSimple__tile--active')
    await expect(empty?.querySelector('.d1-chartTreemapSimple__emptyLabel')).toHaveTextContent('No tiles')
  }
}
// :story-items [!] System label / Системная метка
