import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartPie from './D1ChartPie.vue'
import { ChartPieWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartPie',
  component: D1ChartPie,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartPieWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartPieWikiStorybook.getWiki(),
  args: ChartPieWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartPie>

export default meta

type Story = StoryObj<typeof meta>

export const ChartPie: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartPie },
    setup: () => ({ args }),
    template: `
      <D1ChartPie
      v-bind="args"
      aria-label="Channel share"
      donut
      center-label="Total"
      :data="args.data ?? [{ label: 'Organic', value: 520 }, { label: 'Paid', value: 310 }, { label: 'Direct', value: 170 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartPie')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartPie__slice').length).toBe(3)
    await expect(component?.querySelectorAll('.d1-chartPie__legendItem').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartPieModes: Story = {
  name: 'Круговой и кольцевой режимы',
  render: () => ({
    components: { D1ChartPie },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pie</div>
            <D1ChartPie
              data-testid="pie-solid"
              aria-label="Solid pie chart"
              legend-position="bottom"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Donut</div>
            <D1ChartPie
              data-testid="pie-donut"
              aria-label="Donut chart"
              donut
              center-label="Orders"
              legend-position="right"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const solidElement = canvasElement.querySelector('[data-testid="pie-solid"]')
    const donutElement = canvasElement.querySelector('[data-testid="pie-donut"]')
    await expect(solidElement).toHaveClass('d1-chartPie--legendPosition--bottom')
    await expect(solidElement?.querySelector('.d1-chartPie__center')).toBeNull()
    await expect(donutElement).toHaveClass('d1-chartPie--donut')
    await expect(donutElement?.querySelector('.d1-chartPie__centerLabel')?.textContent).toBe('Orders')
  }
}
export const ChartPieEmptyAndSkeleton: Story = {
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1ChartPie, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartPie
              data-testid="pie-empty"
              aria-label="Empty pie chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartPie
                data-testid="pie-skeleton"
                aria-label="Loading pie chart"
                donut
                is-skeleton
                center-label="Loading"
                :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 50 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="pie-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="pie-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chartPie--empty')
    await expect(emptyElement?.querySelector('.d1-chartPie__emptyLabel')?.textContent).toBe('No records')
    await expect(skeletonElement?.querySelector('.d1-chartPie__visual')).toBeInTheDocument()
  }
}
export const ChartPieTestInteractionAndSingleSlice: Story = {
  name: 'Тест: Выбор в легенде, один сегмент 100% и неинтерактивный режим',
  render: () => ({
    components: { D1ChartPie },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive donut</div>
            <D1ChartPie
              data-testid="pie-interactive"
              aria-label="Interactive donut"
              donut
              center-label="All"
              :inner-radius="0.65"
              :pad-angle="2"
              :start-angle="-90"
              :data="[{ label: 'First', value: 70 }, { label: 'Second', value: 30 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">single slice, no legend</div>
            <D1ChartPie
              data-testid="pie-single"
              aria-label="Single slice pie"
              :show-legend="false"
              :interactive="false"
              :data="[{ label: 'Only', value: 100 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const interactiveElement = canvasElement.querySelector('[data-testid="pie-interactive"]')
    const singleElement = canvasElement.querySelector('[data-testid="pie-single"]')
    const secondLegend = interactiveElement?.querySelectorAll<HTMLButtonElement>('.d1-chartPie__legendItem')?.[1]
    await expect(secondLegend).toBeInTheDocument()
    if (secondLegend) {
      await userEvent.click(secondLegend)
      await expect(interactiveElement?.querySelector('.d1-chartPie__centerLabel')?.textContent).toBe('Second')
    }
    await expect(singleElement?.querySelectorAll('.d1-chartPie__slice').length).toBe(1)
    await expect(singleElement?.querySelector('.d1-chartPie__legend')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
