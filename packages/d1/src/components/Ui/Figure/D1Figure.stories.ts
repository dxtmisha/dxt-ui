import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Figure from './D1Figure.vue'
import { FigureWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Figure',
  component: D1Figure,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FigureWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FigureWikiStorybook.getWiki(),
  args: FigureWikiStorybook.getValues()
} satisfies Meta<typeof D1Figure>

export default meta

type Story = StoryObj<typeof meta>

export const Figure: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Figure },
    setup: () => ({ args }),
    template: `
      <D1Figure v-bind="args" image="https://picsum.photos/id/15/800/500" caption="The new bridge" source="Reuters" source-href="#source"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Source: Reuters')
    await expect(canvasElement.querySelector('.d1-figure__source a')).toHaveAttribute('href', '#source')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FigureSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Figure },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Figure>
  <template #default><div data-testid="media">Chart</div></template>
  <template #caption>Own caption</template>
</D1Figure>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('media')).toBeInTheDocument()
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Own caption')
  }
}
export const FigureTestEmpty: Story = {
  name: 'Тест: без подписи и с опасным адресом',
  render: () => ({
    components: { D1Figure },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Figure data-testid="empty"/>
<D1Figure data-testid="source" source="Agency" source-href="javascript:void(0)"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty').querySelector('figcaption')).toBeNull()
    await expect(canvas.getByTestId('source').querySelector('a')).toBeNull()
  }
}
export const FigureTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Figure, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Figure caption="Caption" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Figure caption="Caption"/></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
