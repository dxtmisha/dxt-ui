import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Timeline from './D1Timeline.vue'
import { TimelineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Timeline',
  component: D1Timeline,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TimelineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TimelineWikiStorybook.getWiki(),
  args: TimelineWikiStorybook.getValues()
} satisfies Meta<typeof D1Timeline>

export default meta

type Story = StoryObj<typeof meta>

export const Timeline: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Timeline },
    setup: () => ({ args }),
    template: `
      <D1Timeline
      v-bind="args"
      :items="[
        { label: 'Order placed', timestamp: '09:15', status: 'success' },
        { label: 'Packed at warehouse', timestamp: '11:40', status: 'active' },
        { label: 'Out for delivery', status: 'muted' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-timeline')
    await expect(root).toBeInTheDocument()
    await expect(root?.tagName).toBe('OL')
    await expect(root?.querySelectorAll('li').length).toBe(3)
    await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Packed at warehouse')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TimelineAlignments: Story = {
  name: 'Выравнивание (start, alternate, end) и горизонтальный режим',
  render: () => ({
    components: { D1Timeline },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="timeline-alternate">
            <D1Timeline
              align="alternate"
              :items="[
                { label: 'Ordered', timestamp: '10:00', status: 'success' },
                { label: 'Packed', timestamp: '12:30', status: 'success' },
                { label: 'In transit', timestamp: '15:00', status: 'active' }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="timeline-horizontal">
            <D1Timeline
              direction="horizontal"
              :items="[
                { label: 'Placed', timestamp: 'Day 1', status: 'success' },
                { label: 'Shipped', timestamp: 'Day 2', status: 'active' },
                { label: 'Delivered', timestamp: 'Day 3', status: 'muted' }
              ]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('timeline-alternate').querySelector('.d1-timeline')).toHaveClass('d1-timeline--align--alternate')
    await expect(canvas.getByTestId('timeline-horizontal').querySelector('.d1-timeline')).toHaveClass('d1-timeline--direction--horizontal')
  }
}
export const TimelinePendingAndReverse: Story = {
  name: 'Ожидающий узел, обратный порядок и компактность',
  render: () => ({
    components: { D1Timeline },
    template: `
        
        <div class="wiki-storybook-card" data-testid="timeline-pending">
          <D1Timeline
            reverse
            compact
            pending="Waiting for courier pickup..."
            :items="[
              { label: 'Order created', timestamp: '09:00', status: 'success' },
              { label: 'Quality check', timestamp: '10:15', status: 'warning' },
              { label: 'Ready for pickup', timestamp: '11:00', status: 'active' }
            ]"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('timeline-pending').querySelector('.d1-timeline')
    await expect(root).toHaveClass('d1-timeline--compact')
    await expect(root?.querySelector('.d1-timeline__pending')).toHaveTextContent('Waiting for courier pickup...')
    await expect(root?.querySelectorAll('li')[0]).toHaveTextContent('Waiting for courier pickup...')
    await expect(root?.querySelectorAll('li')[1]).toHaveTextContent('Ready for pickup')
  }
}
export const TimelineTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Timeline, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Timeline is-skeleton :items="[{ label: 'Ordered', status: 'success' }]" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Timeline :items="[{ label: 'Ordered', status: 'success' }]" />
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
