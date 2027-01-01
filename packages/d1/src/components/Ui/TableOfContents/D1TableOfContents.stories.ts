import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1TableOfContents from './D1TableOfContents.vue'
import { TableOfContentsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/TableOfContents',
  component: D1TableOfContents,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TableOfContentsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TableOfContentsWikiStorybook.getWiki(),
  args: TableOfContentsWikiStorybook.getValues()
} satisfies Meta<typeof D1TableOfContents>

export default meta

type Story = StoryObj<typeof meta>

export const TableOfContents: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableOfContents },
    setup: () => ({ args }),
    template: `
      <D1TableOfContents v-bind="args" label="Contents" :list="[{ id: 'start', label: 'How it began' }, { id: 'cost', label: 'What it cost', level: 2 }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('nav')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-tableOfContents a')).toHaveLength(2)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TableOfContentsSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1TableOfContents },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide>
  <template #label>In this article</template>
  <template #item="{ label }">→ {{ label }}</template>
</D1TableOfContents>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-tableOfContents__title')).toHaveTextContent('In this article')
    await expect(canvasElement.querySelector('.d1-tableOfContents a')).toHaveTextContent('→ One')
  }
}
export const TableOfContentsEventSelected: Story = {
  name: 'Событие update:selected',
  render: () => ({
    components: { D1TableOfContents },
    setup() {
      const selected = ref('')
      const onSelected = (id: string) => {
        selected.value = id
      }
      return { selected, onSelected }
    },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]" observe-hide @update:selected="onSelected"/>
<div class="wiki-storybook-card" data-testid="result">{{ selected }}</div>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Two' })
    link.addEventListener('click', event => event.preventDefault())
    await userEvent.click(link)
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('two'))
    await expect(link).toHaveAttribute('aria-current', 'location')
  }
}
export const TableOfContentsTestSelected: Story = {
  name: 'Тест: управляемый заголовок и названия',
  render: () => ({
    components: { D1TableOfContents },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" selected="one" observe-hide/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('nav')).toHaveAttribute('aria-label', 'Table of contents')
    await expect(canvasElement.querySelector('.d1-tableOfContents a')).toHaveAttribute('aria-current', 'location')
  }
}
export const TableOfContentsTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1TableOfContents, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide/></div>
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
