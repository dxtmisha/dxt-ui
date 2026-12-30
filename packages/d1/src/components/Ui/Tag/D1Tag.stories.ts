import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Tag from './D1Tag.vue'
import { TagWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Tag',
  component: D1Tag,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TagWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TagWikiStorybook.getWiki(),
  args: TagWikiStorybook.getValues()
} satisfies Meta<typeof D1Tag>

export default meta

type Story = StoryObj<typeof meta>

export const Tag: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Tag },
    setup: () => ({ args }),
    template: `
      <D1Tag v-bind="args" label="In stock" />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-tag')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveTextContent('In stock')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TagDotAndIcon: Story = {
  name: 'Точка-индикатор и иконка',
  render: () => ({
    components: { D1Tag },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag dot label="In stock" data-testid="tag-dot" />
          <D1Tag icon="local_offer" label="-20% Sale" data-testid="tag-icon" />
          <D1Tag tag="div" label="Block tag" data-testid="tag-div" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tag-dot')).toHaveClass('d1-tag--dot')
    await expect(canvas.getByTestId('tag-dot').querySelector('.d1-tag__indicator')).toHaveAttribute('aria-hidden', 'true')
    await expect(canvas.getByTestId('tag-div').tagName).toBe('DIV')
  }
}
export const TagClosable: Story = {
  name: 'Закрываемые метки и событие close',
  render: () => ({
    components: { D1Tag },
    setup() {
      const tags = ref(['Organic', 'Free delivery', 'On sale'])
      const removed = ref('none')
      const onClose = (name: string) => {
        tags.value = tags.value.filter((item: string) => item !== name)
        removed.value = name
      }
      return { tags, removed, onClose }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <D1Tag
              v-for="name in tags"
              :key="name"
              closable
              :label="name"
              :data-testid="'tag-' + name"
              @close="onClose(name)"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="tag-removed">{{ removed }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const closeButton = canvas.getByTestId('tag-Organic').querySelector('button') as HTMLButtonElement
    await userEvent.click(closeButton)
    await waitFor(async () => {
      await expect(canvas.getByTestId('tag-removed')).toHaveTextContent('Organic')
    })
  }
}
export const TagTestStates: Story = {
  name: 'Тест: состояния disabled и hide',
  render: () => ({
    components: { D1Tag },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag disabled closable label="Disabled" data-testid="tag-disabled" />
          <D1Tag hide label="Hidden" data-testid="tag-hide" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tag-disabled')).toHaveClass('d1-tag--disabled')
    await expect(canvas.getByTestId('tag-disabled').querySelector('button')).toBeDisabled()
    await expect(canvas.getByTestId('tag-hide')).toHaveClass('d1-tag--hide')
    await expect(canvas.getByTestId('tag-hide')).toHaveAttribute('aria-hidden', 'true')
  }
}
export const TagTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Tag, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Tag is-skeleton label="Loading" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Tag label="Ready" />
          </div>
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
