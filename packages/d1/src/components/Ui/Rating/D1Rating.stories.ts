import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Rating from './D1Rating.vue'
import { RatingWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Rating',
  component: D1Rating,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: RatingWikiStorybook.getDescription()
      }
    }
  },
  argTypes: RatingWikiStorybook.getWiki(),
  args: RatingWikiStorybook.getValues()
} satisfies Meta<typeof D1Rating>

export default meta

type Story = StoryObj<typeof meta>

export const Rating: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Rating },
    setup: () => ({ args }),
    template: `
      <D1Rating v-bind="args" :value="4.3" :count="128"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-rating__item')).toHaveLength(5)
    await expect(canvasElement.querySelector('.d1-rating__list')).toHaveAttribute('aria-label', 'Rating 4.3 out of 5')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const RatingSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Rating },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="3" :count="12">
    <template #item="{ state }">{{ state === 'full' ? '●' : '○' }}</template>
    <template #count="{ count }">({{ count }} reviews)</template>
  </D1Rating>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-rating__count')).toHaveTextContent('(12 reviews)')
    await expect(canvasElement.querySelector('.d1-rating__list')).toHaveTextContent('●●●○○')
  }
}
export const RatingTestCases: Story = {
  name: 'Тест: граничных значений',
  render: () => ({
    components: { D1Rating },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="9" data-testid="over"/>
  <D1Rating :value="-1" data-testid="under"/>
  <D1Rating data-testid="empty"/>
  <D1Rating :value="7" :max="10" data-testid="ten"/>
  <D1Rating :value="4" value-hide data-testid="hidden"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.d1-rating__' + name)
    await expect(part('over', 'value')).toHaveTextContent('5')
    await expect(part('under', 'value')).toHaveTextContent('0')
    await expect(part('empty', 'value')).toHaveTextContent('0')
    await expect(canvas.getByTestId('ten').querySelectorAll('.d1-rating__item')).toHaveLength(10)
    await expect(part('hidden', 'value')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
