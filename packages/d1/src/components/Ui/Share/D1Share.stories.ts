import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Share from './D1Share.vue'
import { ShareWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Share',
  component: D1Share,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ShareWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ShareWikiStorybook.getWiki(),
  args: ShareWikiStorybook.getValues()
} satisfies Meta<typeof D1Share>

export default meta

type Story = StoryObj<typeof meta>

export const Share: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Share },
    setup: () => ({ args }),
    template: `
      <D1Share v-bind="args" url="https://example.com/news" title="News"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-share')).toHaveAttribute('role', 'group')
    await expect(canvasElement.querySelectorAll('.d1-share__list li').length).toBeGreaterThanOrEqual(7)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ShareSlots: Story = {
  name: 'Слот',
  render: () => ({
    components: { D1Share },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/">
  <span data-testid="counter">12</span>
</D1Share>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('counter')).toHaveTextContent('12')
  }
}
export const ShareEventCopy: Story = {
  name: 'Событие copy',
  render: () => ({
    components: { D1Share },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => undefined } })
      return { copied, onCopy }
    },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/news" :networks="[]" native-hide @copy="onCopy"/>
<div class="wiki-storybook-card" data-testid="result">{{ copied }}</div>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button'))
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('https://example.com/news'))
  }
}
export const ShareEventShare: Story = {
  name: 'Событие share',
  render: () => ({
    components: { D1Share },
    setup() {
      const shared = ref('')
      const onShare = (network: string) => {
        shared.value = network
      }
      const onLink = (event: Event) => event.preventDefault()
      return { shared, onShare, onLink }
    },
    template: `
        
<div class="wiki-storybook-flex-column">
<div @click="onLink"><D1Share url="https://example.com/news" :networks="['telegram']" native-hide copy-hide @share="onShare"/></div>
<div class="wiki-storybook-card" data-testid="result">{{ shared }}</div>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector('.d1-share a') as HTMLElement)
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('telegram'))
  }
}
export const ShareVertical: Story = {
  name: 'Вертикальная раскладка',
  render: () => ({
    components: { D1Share },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Share vertical url="https://example.com/" :networks="['email']"/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-share')).toHaveClass('d1-share--vertical')
    await expect(canvasElement.querySelector('.d1-share a')?.getAttribute('href')).toContain('mailto:')
  }
}
export const ShareTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Share, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Share url="https://example.com/" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Share url="https://example.com/"/></div>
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
