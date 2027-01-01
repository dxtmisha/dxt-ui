import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Ticker from './D1Ticker.vue'
import { TickerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Ticker',
  component: D1Ticker,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TickerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TickerWikiStorybook.getWiki(),
  args: TickerWikiStorybook.getValues()
} satisfies Meta<typeof D1Ticker>

export default meta

type Story = StoryObj<typeof meta>

export const Ticker: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Ticker },
    setup: () => ({ args }),
    template: `
      <D1Ticker v-bind="args" label="Breaking" :list="[{ label: 'Bridge is open', href: '#bridge' }, { label: 'Rate is unchanged' }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-ticker')).toHaveAttribute('role', 'region')
    await expect(canvasElement.querySelectorAll('.d1-ticker__list')).toHaveLength(2)
    await expect(canvasElement.querySelector('.d1-ticker__list[aria-hidden="true"]')).toHaveAttribute('aria-hidden')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TickerSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Ticker },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]">
  <template #label>Live</template>
  <template #item="{ label }">● {{ label }}</template>
</D1Ticker>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-ticker__label')).toHaveTextContent('Live')
    await expect(canvasElement.querySelector('.d1-ticker__item')).toHaveTextContent('● News')
  }
}
export const TickerEventPaused: Story = {
  name: 'Событие update:paused',
  render: () => ({
    components: { D1Ticker },
    setup() {
      const paused = ref('false')
      const onPaused = (value: boolean) => {
        paused.value = String(value)
      }
      return { paused, onPaused }
    },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]" @update:paused="onPaused"/>
<div class="wiki-storybook-card" data-testid="result">{{ paused }}</div>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('true'))
    await expect(canvasElement.querySelector('.d1-ticker')).toHaveClass('d1-ticker--paused')
    await expect(canvas.getByRole('button', { name: 'Play' })).toBeInTheDocument()
  }
}
export const TickerTestOptions: Story = {
  name: 'Тест: длительность, скрытая кнопка и опасный адрес',
  render: () => ({
    components: { D1Ticker },
    template: `
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News', href: 'javascript:void(0)' }]" :duration="5" control-hide/>
</div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-ticker') as HTMLElement
    await expect(component.style.getPropertyValue('--sys-duration')).toBe('5s')
    await expect(component.querySelector('button')).toBeNull()
    await expect(component.querySelector('a')).toBeNull()
  }
}
export const TickerTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Ticker, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Ticker :list="[{ label: 'News' }]" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Ticker :list="[{ label: 'News' }]"/></div>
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
