import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ArticleCard from './D1ArticleCard.vue'
import { ArticleCardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ArticleCard',
  component: D1ArticleCard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ArticleCardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ArticleCardWikiStorybook.getWiki(),
  args: ArticleCardWikiStorybook.getValues()
} satisfies Meta<typeof D1ArticleCard>

export default meta

type Story = StoryObj<typeof meta>

export const ArticleCard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleCard },
    setup: () => ({ args }),
    template: `
      <D1ArticleCard v-bind="args" rubric="World" label="City opens a new bridge" href="#bridge" description="The crossing shortens the way to the centre by twenty minutes." author="Anna Lee" date="2026-12-31" :reading-time="5" :views="1200"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleCard__title a')).toHaveAttribute('href', '#bridge')
    await expect(canvasElement.querySelector('.d1-articleCard__rubric')).toHaveTextContent('World')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ArticleCardSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ArticleCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard label="Title">
  <template #rubric>Own category</template>
  <template #footer>Updated an hour ago</template>
</D1ArticleCard>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleCard__rubric')).toHaveTextContent('Own category')
    await expect(canvasElement.querySelector('.d1-articleCard__footer')).toHaveTextContent('Updated an hour ago')
  }
}
export const ArticleCardLayout: Story = {
  name: 'Раскладки',
  render: () => ({
    components: { D1ArticleCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard horizontal stretched label="Horizontal card" href="#one"/>
<D1ArticleCard featured label="Featured card"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('.d1-articleCard')
    await expect(cards[0]).toHaveClass('d1-articleCard--horizontal')
    await expect(cards[0]).toHaveClass('d1-articleCard--stretched')
    await expect(cards[1]).toHaveClass('d1-articleCard--featured')
  }
}
export const ArticleCardTestEmpty: Story = {
  name: 'Тест: пустые части и микроразметка',
  render: () => ({
    components: { D1ArticleCard },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard data-testid="empty" label="Only a title"/>
<D1ArticleCard data-testid="schema" label="Marked up" date="2026-12-31" schema/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty').querySelector('.d1-articleCard__rubric')).toBeNull()
    await expect(canvas.getByTestId('empty').querySelector('[itemprop]')).toBeNull()
    await expect(canvas.getByTestId('schema')).toHaveAttribute('itemtype', 'https://schema.org/Article')
  }
}
export const ArticleCardTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleCard, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleCard label="Title" rubric="World" date="2026-12-31" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleCard label="Title" rubric="World" date="2026-12-31"/></div>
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
