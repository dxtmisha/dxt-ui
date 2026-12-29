import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CardMedia from './D1CardMedia.vue'
import { CardMediaWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { image1, image2 } from '@dxtmisha/wiki/media'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CardMedia',
  component: D1CardMedia,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CardMediaWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CardMediaWikiStorybook.getWiki(),
  args: CardMediaWikiStorybook.getValues()
} satisfies Meta<typeof D1CardMedia>

export default meta

type Story = StoryObj<typeof meta>

export const CardMedia: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CardMedia },
    setup: () => ({ args }),
    template: `
      <D1CardMedia v-bind="args" :image="image1" :badges="['New']" :actions-list="[{ icon: 'favorite', value: 'favorite' }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-cardMedia__badges')).toHaveTextContent('New')
    await expect(canvasElement.querySelector('.d1-cardMedia__actions')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CardMediaSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1CardMedia },
    setup() {
      return { image1, image2 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia>
    <div>Own media</div>
    <template #overlay>Video 0:42</template>
  </D1CardMedia>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-cardMedia__body')).toHaveTextContent('Own media')
    await expect(canvasElement.querySelector('.d1-cardMedia__overlay')).toHaveTextContent('Video 0:42')
  }
}
export const CardMediaTestCases: Story = {
  name: 'Тест: карусели и пустой области',
  render: () => ({
    components: { D1CardMedia },
    setup() {
      return { image1, image2 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia :carousel-attrs="{ list: [{ value: 'one', image: image1 }, { value: 'two', image: image2 }], selected: 'one' }" data-testid="carousel"/>
  <D1CardMedia data-testid="empty"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('carousel').querySelector('.d1-cardMedia__body')).toBeInTheDocument()
    await expect(canvas.getByTestId('empty').children).toHaveLength(0)
  }
}
export const CardMediaTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1CardMedia, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1CardMedia :image="{ value: 'star' }" :badges="['New']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1CardMedia :image="{ value: 'star' }" :badges="['New']"/></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
