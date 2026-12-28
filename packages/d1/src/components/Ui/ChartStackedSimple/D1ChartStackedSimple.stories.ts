import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChartStackedSimple from './D1ChartStackedSimple.vue'
import { ChartStackedSimpleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChartStackedSimple',
  component: D1ChartStackedSimple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChartStackedSimpleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChartStackedSimpleWikiStorybook.getWiki(),
  args: ChartStackedSimpleWikiStorybook.getValues()
} satisfies Meta<typeof D1ChartStackedSimple>

export default meta

type Story = StoryObj<typeof meta>

export const ChartStackedSimple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartStackedSimple },
    setup: () => ({ args }),
    template: `
      <D1ChartStackedSimple
      v-bind="args"
      aria-label="Storage breakdown"
      :data="args.data ?? [{ label: 'Media', value: 54 }, { label: 'Docs', value: 28 }, { label: 'Other', value: 18 }]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartStackedSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartStackedSimple__segment').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChartStackedSimpleSizesAndOptions: Story = {
  name: 'Размеры и настройки отображения',
  render: () => ({
    components: { D1ChartStackedSimple },
    template: `
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm + percent only</div>
            <D1ChartStackedSimple
              data-testid="stacked-sm"
              aria-label="Small stacked bar"
              size="sm"
              :show-values="false"
              :data="[{ label: 'TypeScript', value: 68 }, { label: 'SCSS', value: 22 }, { label: 'JSON', value: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg</div>
            <D1ChartStackedSimple
              data-testid="stacked-lg"
              aria-label="Large stacked bar"
              size="lg"
              :data="[{ label: 'Done', value: 50 }, { label: 'In Progress', value: 30 }, { label: 'Todo', value: 20 }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const smallElement = canvasElement.querySelector('[data-testid="stacked-sm"]')
    const largeElement = canvasElement.querySelector('[data-testid="stacked-lg"]')
    await expect(smallElement).toHaveClass('d1-chartStackedSimple--size--sm')
    await expect(largeElement).toHaveClass('d1-chartStackedSimple--size--lg')
  }
}
export const ChartStackedSimpleTestInteractionAndEmpty: Story = {
  name: 'Тест: Выбор сегмента, пустое состояние и классы скелетона',
  render: () => ({
    components: { D1ChartStackedSimple },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive</div>
            <D1ChartStackedSimple
              data-testid="stacked-interactive"
              aria-label="Interactive stacked bar"
              :data="[{ label: 'One', value: 60 }, { label: 'Two', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartStackedSimple
              data-testid="stacked-empty"
              aria-label="Empty stacked bar"
              text-no-data="Empty breakdown"
              is-skeleton
              :data="[]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const interactiveElement = canvasElement.querySelector('[data-testid="stacked-interactive"]')
    const emptyElement = canvasElement.querySelector('[data-testid="stacked-empty"]')
    const secondSegment = interactiveElement?.querySelectorAll<HTMLButtonElement>('.d1-chartStackedSimple__segment')?.[1]
    if (secondSegment) {
      await userEvent.click(secondSegment)
      await expect(interactiveElement?.querySelectorAll('.d1-chartStackedSimple__segment')?.[0]).toHaveClass('d1-chartStackedSimple--muted')
    }
    await expect(emptyElement).toHaveClass('d1-chartStackedSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartStackedSimple__emptyLabel')?.textContent).toBe('Empty breakdown')
  }
}
// :story-items [!] System label / Системная метка
