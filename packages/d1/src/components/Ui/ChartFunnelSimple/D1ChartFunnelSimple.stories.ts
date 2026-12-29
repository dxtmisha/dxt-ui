import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartFunnelSimple from './D1ChartFunnelSimple.vue'
import { ChartFunnelSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartFunnelSimple',
  component: D1ChartFunnelSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartFunnelSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartFunnelSimpleWikiStorybook.getWiki(),
  args: ChartFunnelSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartFunnelSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartFunnelSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartFunnelSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartFunnelSimple
      v-bind="args"
      aria-label="Checkout funnel"
      :data="args.data ?? [{ label: 'Visits', value: 1000 }, { label: 'Cart', value: 520 }, { label: 'Checkout', value: 260 }, { label: 'Paid', value: 130 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartFunnelSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartFunnelSimple__item').length).toBe(4)
    await expect(component?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartFunnelSimpleAlignment: Story = {
  name: 'Выравнивание и отображение конверсии',
  render: () => ({
    components: { D1ChartFunnelSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <D1ChartFunnelSimple
              data-testid="funnel-center"
              aria-label="Centered funnel"
              align="center"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start + no conversion</div>
            <D1ChartFunnelSimple
              data-testid="funnel-start"
              aria-label="Start-aligned funnel"
              align="start"
              :show-conversion="false"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const centerElement = canvasElement.querySelector('[data-testid="funnel-center"]')
    const startElement = canvasElement.querySelector('[data-testid="funnel-start"]')
    await expect(centerElement).toHaveClass('d1-chartFunnelSimple--align--center')
    await expect(centerElement?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(2)
    await expect(startElement).toHaveClass('d1-chartFunnelSimple--align--start')
    await expect(startElement?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(0)
  }
}
export const ChartFunnelSimpleTestEmptyAndAdaptive: Story = {
  name: 'Тест: Пустое состояние, textNoData, компактный режим и скелетон',
  render: () => ({
    components: { D1ChartFunnelSimple },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartFunnelSimple
              data-testid="funnel-empty"
              aria-label="Empty funnel"
              text-no-data="No stages"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compactAlways</div>
            <D1ChartFunnelSimple
              data-testid="funnel-compact"
              aria-label="Compact funnel"
              adaptive="compactAlways"
              :data="[{ label: 'A', value: 100 }, { label: 'B', value: 40 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="funnel-empty"]')
    const compactElement = canvasElement.querySelector('[data-testid="funnel-compact"]')
    await expect(emptyElement).toHaveClass('d1-chartFunnelSimple--empty')
    await expect(emptyElement?.querySelectorAll('.d1-chartFunnelSimple__emptyBar').length).toBe(4)
    await expect(emptyElement?.querySelector('.d1-chartFunnelSimple__emptyLabel')?.textContent).toBe('No stages')
    await expect(compactElement).toHaveClass('d1-chartFunnelSimple--adaptive--compactAlways')
  }
}
// :story-items [!] System label / Системная метка
