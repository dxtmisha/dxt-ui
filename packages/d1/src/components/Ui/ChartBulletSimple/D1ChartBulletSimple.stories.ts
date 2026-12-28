import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartBulletSimple from './D1ChartBulletSimple.vue'
import { ChartBulletSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartBulletSimple',
  component: D1ChartBulletSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartBulletSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartBulletSimpleWikiStorybook.getWiki(),
  args: ChartBulletSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartBulletSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartBulletSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartBulletSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartBulletSimple
      v-bind="args"
      aria-label="Quarterly KPIs"
      :data="args.data ?? [{ label: 'Revenue', value: 92, target: 80, max: 100, ranges: [50, 80, 100] }, { label: 'Signups', value: 64, target: 85, max: 100, ranges: [40, 75, 100] }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartBulletSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartBulletSimple__item').length).toBe(2)
    await expect(component?.querySelectorAll('.d1-chartBulletSimple__target').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartBulletSimpleSizesAndRanges: Story = {
  name: 'Размеры и фоновые зоны',
  render: () => ({
    components: { D1ChartBulletSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm</div>
            <D1ChartBulletSimple
              data-testid="bullet-sm"
              aria-label="Small bullet KPI"
              size="sm"
              :data="[{ label: 'SLA Uptime', value: 98, target: 95, max: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg + ranges</div>
            <D1ChartBulletSimple
              data-testid="bullet-lg"
              aria-label="Large bullet KPI with ranges"
              size="lg"
              :data="[{ label: 'Budget', value: 72, target: 85, max: 100, ranges: [50, 80, 100] }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const smallElement = canvasElement.querySelector('[data-testid="bullet-sm"]')
    const largeElement = canvasElement.querySelector('[data-testid="bullet-lg"]')
    await expect(smallElement).toHaveClass('d1-chartBulletSimple--size--sm')
    await expect(smallElement?.querySelector('.d1-chartBulletSimple__item')).toHaveClass('d1-chartBulletSimple--achieved')
    await expect(largeElement).toHaveClass('d1-chartBulletSimple--size--lg')
    await expect(largeElement?.querySelectorAll('.d1-chartBulletSimple__range').length).toBe(3)
  }
}
export const ChartBulletSimpleTestEmptyAndOptions: Story = {
  name: 'Тест: Пустое состояние, скрытая цель и классы скелетона',
  render: () => ({
    components: { D1ChartBulletSimple },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartBulletSimple
              data-testid="bullet-empty"
              aria-label="Empty bullet KPI"
              text-no-data="No KPI targets"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">no target</div>
            <D1ChartBulletSimple
              data-testid="bullet-no-target"
              aria-label="Bullet without target"
              :show-target="false"
              :data="[{ label: 'Tasks', value: 60, target: 80, max: 100 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="bullet-empty"]')
    const noTargetElement = canvasElement.querySelector('[data-testid="bullet-no-target"]')
    await expect(emptyElement).toHaveClass('d1-chartBulletSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartBulletSimple__emptyLabel')?.textContent).toBe('No KPI targets')
    await expect(noTargetElement?.querySelector('.d1-chartBulletSimple__target')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
