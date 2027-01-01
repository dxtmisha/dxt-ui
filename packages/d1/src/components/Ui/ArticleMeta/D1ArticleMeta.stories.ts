import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ArticleMeta from './D1ArticleMeta.vue'
import { ArticleMetaWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ArticleMeta',
  component: D1ArticleMeta,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ArticleMetaWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ArticleMetaWikiStorybook.getWiki(),
  args: ArticleMetaWikiStorybook.getValues()
} satisfies Meta<typeof D1ArticleMeta>

export default meta

type Story = StoryObj<typeof meta>

export const ArticleMeta: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleMeta },
    setup: () => ({ args }),
    template: `
      <D1ArticleMeta v-bind="args" author="Anna Lee" author-href="#anna" date="2026-12-31" :reading-time="5" :views="1200" language="en-US"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleMeta__author')).toHaveAttribute('href', '#anna')
    await expect(canvasElement.querySelector('.d1-articleMeta__readingTime')).toHaveTextContent('5 min read')
    await expect(canvasElement.querySelector('.d1-articleMeta__views')).toHaveTextContent('Views: 1,200')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ArticleMetaSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ArticleMeta },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta author="Anna Lee">
  <template #author>Editorial team</template>
  <template #default><span data-testid="extra">Updated</span></template>
</D1ArticleMeta>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleMeta')).toHaveTextContent('Editorial team')
    await expect(within(canvasElement).getByTestId('extra')).toBeInTheDocument()
  }
}
export const ArticleMetaTestValues: Story = {
  name: 'Тест: пустые и нулевые значения',
  render: () => ({
    components: { D1ArticleMeta },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta data-testid="empty"/>
<D1ArticleMeta data-testid="zero" :views="0" author="Anna" author-href="javascript:void(0)"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty')).toBeEmptyDOMElement()
    await expect(canvas.getByTestId('zero')).toHaveTextContent('Views: 0')
    await expect(canvas.getByTestId('zero').querySelector('a')).toBeNull()
  }
}
export const ArticleMetaTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleMeta, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleMeta author="Anna" :reading-time="5" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleMeta author="Anna" :reading-time="5"/></div>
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
