import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartBarSimple from './D1ChartBarSimple.vue'
import { ChartBarSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartBarSimple',
  component: D1ChartBarSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartBarSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartBarSimpleWikiStorybook.getWiki(),
  args: ChartBarSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartBarSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartBarSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartBarSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartBarSimple
      v-bind="args"
      aria-label="Quarterly revenue"
      :data="args.data ?? [{ label: 'Q1', value: 420 }, { label: 'Q2', value: 680 }, { label: 'Q3', value: 540 }, { label: 'Q4', value: 890 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartBarSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(4)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartBarSimpleOrientation: Story = {
  name: 'Ориентация и отображение процентов',
  render: () => ({
    components: { D1ChartBarSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <D1ChartBarSimple
              data-testid="bar-simple-vertical"
              aria-label="Vertical bar chart"
              orientation="vertical"
              :data="[{ label: 'Mon', value: 40 }, { label: 'Tue', value: 75 }, { label: 'Wed', value: 55 }, { label: 'Thu', value: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">horizontal + showPercent</div>
            <D1ChartBarSimple
              data-testid="bar-simple-horizontal"
              aria-label="Horizontal bar chart"
              orientation="horizontal"
              show-percent
              :data="[{ label: 'Direct', value: 50 }, { label: 'Search', value: 30 }, { label: 'Referral', value: 20 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const verticalElement = canvasElement.querySelector('[data-testid="bar-simple-vertical"]')
    const horizontalElement = canvasElement.querySelector('[data-testid="bar-simple-horizontal"]')
    await expect(verticalElement).toHaveClass('d1-chartBarSimple--orientation--vertical')
    await expect(verticalElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(4)
    await expect(horizontalElement).toHaveClass('d1-chartBarSimple--orientation--horizontal')
    await expect(horizontalElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(3)
    await expect(horizontalElement?.querySelector('.d1-chartBarSimple__valueLabel')?.textContent).toContain('%')
  }
}
export const ChartBarSimpleEmptyAndSkeleton: Story = {
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1ChartBarSimple, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartBarSimple
              data-testid="bar-simple-empty"
              aria-label="Empty bar chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartBarSimple
                data-testid="bar-simple-skeleton"
                aria-label="Loading bar chart"
                is-skeleton
                :data="[{ label: 'A', value: 45 }, { label: 'B', value: 80 }, { label: 'C', value: 60 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="bar-simple-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="bar-simple-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chartBarSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartBarSimple__emptyLabel')?.textContent).toBe('No records')
    await expect(emptyElement?.querySelectorAll('.d1-chartBarSimple__emptyBar').length).toBe(5)
    await expect(skeletonElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(3)
  }
}
export const ChartBarSimpleTestOverflowAndStates: Story = {
  name: 'Тест: Сворачивание остатка, адаптивный компактный режим, слот empty и clientOnly',
  render: () => ({
    components: { D1ChartBarSimple },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">maxItems: 3 + adaptive: compactAlways</div>
            <D1ChartBarSimple
              data-testid="bar-simple-overflow"
              text-chart="Overflow breakdown"
              adaptive="compactAlways"
              :max-items="3"
              :min-bar-width="32"
              :bar-gap="8"
              :width="320"
              :data="[{ label: 'A', value: 10 }, { label: 'B', value: 20 }, { label: 'C', value: 30 }, { label: 'D', value: 40 }, { label: 'E', value: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">custom #empty slot + clientOnly</div>
            <D1ChartBarSimple
              data-testid="bar-simple-slot"
              aria-label="Custom empty chart"
              client-only
              :data="[]"
            >
              <template #empty>
                <span data-testid="bar-simple-custom-empty">Custom empty placeholder</span>
              </template>
            </D1ChartBarSimple>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const overflowElement = canvasElement.querySelector('[data-testid="bar-simple-overflow"]')
      const slotElement = canvasElement.querySelector('[data-testid="bar-simple-slot"]')
      await expect(overflowElement).toHaveAttribute('aria-label', 'Overflow breakdown')
      await expect(overflowElement).toHaveClass('d1-chartBarSimple--adaptive--compactAlways')
      const items = overflowElement?.querySelectorAll('.d1-chartBarSimple__item')
      await expect(items?.length).toBe(3)
      await expect(items?.[2]?.querySelector('.d1-chartBarSimple__label')?.textContent).toBe('+3')
      await expect(slotElement).toHaveClass('d1-chartBarSimple--empty')
      await expect(slotElement?.querySelector('[data-testid="bar-simple-custom-empty"]')?.textContent).toBe('Custom empty placeholder')
    })
  }
}
// :story-items [!] System label / Системная метка
