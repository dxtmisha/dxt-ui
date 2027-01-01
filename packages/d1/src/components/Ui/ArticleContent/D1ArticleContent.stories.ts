import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ArticleContent from './D1ArticleContent.vue'
import { ArticleContentWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ArticleContent',
  component: D1ArticleContent,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ArticleContentWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ArticleContentWikiStorybook.getWiki(),
  args: ArticleContentWikiStorybook.getValues()
} satisfies Meta<typeof D1ArticleContent>

export default meta

type Story = StoryObj<typeof meta>

export const ArticleContent: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleContent },
    setup: () => ({ args }),
    template: `
      <D1ArticleContent v-bind="args" html="<h2>Why it matters</h2><p>It shortens the way to the centre.</p>"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleContent h2')).toHaveTextContent('Why it matters')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ArticleContentSlots: Story = {
  name: 'Содержимое слота',
  render: () => ({
    components: { D1ArticleContent },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent tag="section"><h2>Slot title</h2><p>Text of the slot.</p></D1ArticleContent>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-articleContent')
    await expect(component?.tagName).toBe('SECTION')
    await expect(component).toHaveTextContent('Text of the slot.')
  }
}
export const ArticleContentSanitize: Story = {
  name: 'Очистка опасной разметки',
  render: () => ({
    components: { D1ArticleContent },
    setup() {
      const html = '<p>Safe text</p><a href="javascript:void(0)" onclick="void 0">link</a>'
      return { html }
    },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent :html="html"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-articleContent a')
    await expect(link).not.toHaveAttribute('href')
    await expect(link).not.toHaveAttribute('onclick')
  }
}
export const ArticleContentTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleContent, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleContent html="<p>Text of the article.</p>" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleContent html="<p>Text of the article.</p>"/></div>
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
