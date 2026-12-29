import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartPieSimple from './D1ChartPieSimple.vue'
import { ChartPieSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartPieSimple',
  component: D1ChartPieSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartPieSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartPieSimpleWikiStorybook.getWiki(),
  args: ChartPieSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartPieSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartPieSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartPieSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartPieSimple
      v-bind="args"
      aria-label="Channel share"
      donut
      center-label="Total"
      :data="args.data ?? [{ label: 'Organic', value: 520 }, { label: 'Paid', value: 310 }, { label: 'Direct', value: 170 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartPieSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartPieSimple__slice').length).toBe(3)
    await expect(component?.querySelectorAll('.d1-chartPieSimple__legendItem').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartPieSimpleModes: Story = {
  name: 'Круговой и кольцевой режимы',
  render: () => ({
    components: { D1ChartPieSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pie</div>
            <D1ChartPieSimple
              data-testid="pie-solid"
              aria-label="Solid pie chart"
              legend-position="bottom"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Donut</div>
            <D1ChartPieSimple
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
    await expect(solidElement).toHaveClass('d1-chartPieSimple--legendPosition--bottom')
    await expect(solidElement?.querySelector('.d1-chartPieSimple__center')).toBeNull()
    await expect(donutElement).toHaveClass('d1-chartPieSimple--donut')
    await expect(donutElement?.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Orders')
  }
}
export const ChartPieSimpleEmptyAndSkeleton: Story = {
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1ChartPieSimple, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartPieSimple
              data-testid="pie-empty"
              aria-label="Empty pie chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartPieSimple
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
    await expect(emptyElement).toHaveClass('d1-chartPieSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartPieSimple__emptyLabel')?.textContent).toBe('No records')
    await expect(skeletonElement?.querySelector('.d1-chartPieSimple__visual')).toBeInTheDocument()
  }
}
export const ChartPieSimpleTestInteractionAndSingleSlice: Story = {
  name: 'Тест: Выбор в легенде, один сегмент 100% и неинтерактивный режим',
  render: () => ({
    components: { D1ChartPieSimple },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive donut</div>
            <D1ChartPieSimple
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
            <D1ChartPieSimple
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
    const secondLegend = interactiveElement?.querySelectorAll<HTMLButtonElement>('.d1-chartPieSimple__legendItem')?.[1]
    await expect(secondLegend).toBeInTheDocument()
    if (secondLegend) {
      await userEvent.click(secondLegend)
      await expect(interactiveElement?.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Second')
    }
    await expect(singleElement?.querySelectorAll('.d1-chartPieSimple__slice').length).toBe(1)
    await expect(singleElement?.querySelector('.d1-chartPieSimple__legend')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
