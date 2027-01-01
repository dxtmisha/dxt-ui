import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Quote from './D1Quote.vue'
import { QuoteWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Quote',
  component: D1Quote,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: QuoteWikiStorybook.getDescription()
      }
    }
  },
  argTypes: QuoteWikiStorybook.getWiki(),
  args: QuoteWikiStorybook.getValues()
} satisfies Meta<typeof D1Quote>

export default meta

type Story = StoryObj<typeof meta>

export const Quote: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Quote },
    setup: () => ({ args }),
    template: `
      <D1Quote v-bind="args" text="We waited for this bridge for ten years." author="Anna Lee" role="Resident" cite="#interview"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('blockquote')).toHaveAttribute('cite', '#interview')
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Anna Lee')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const QuoteSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Quote },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Quote>
  <template #default><p>Quote from the slot.</p></template>
  <template #author>Press service</template>
</D1Quote>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('blockquote')).toHaveTextContent('Quote from the slot.')
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Press service')
  }
}
export const QuoteTestEmpty: Story = {
  name: 'Тест: без автора',
  render: () => ({
    components: { D1Quote },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Quote text="Words" cite="javascript:void(0)"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('figcaption')).toBeNull()
    await expect(canvasElement.querySelector('blockquote')).not.toHaveAttribute('cite')
  }
}
export const QuoteTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Quote, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quote text="Words" author="Anna" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quote text="Words" author="Anna"/></div>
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
