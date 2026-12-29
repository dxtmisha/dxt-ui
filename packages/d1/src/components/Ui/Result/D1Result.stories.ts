import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Result from './D1Result.vue'
import { ResultWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Result',
  component: D1Result,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ResultWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ResultWikiStorybook.getWiki(),
  args: ResultWikiStorybook.getValues()
} satisfies Meta<typeof D1Result>

export default meta

type Story = StoryObj<typeof meta>

export const Result: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Result },
    setup: () => ({ args }),
    template: `
      <D1Result
      v-bind="args"
      label="Order confirmed"
      subtitle="Order #2026-4812"
      description="Confirmation has been sent to your email."
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-result')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveAttribute('role', 'status')
    await expect(root).toHaveTextContent('Order confirmed')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ResultStatuses: Story = {
  name: 'Семантические статусы (success, error, warning, info, empty)',
  render: () => ({
    components: { D1Result },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-success">
            <D1Result status="success" label="Payment received" description="Order #4812 is being prepared." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-error">
            <D1Result status="error" label="Payment failed" description="Your card was declined." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-warning">
            <D1Result status="warning" label="Low stock" description="Only 1 item remains." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-info">
            <D1Result status="info" label="Scheduled delivery" description="Courier arrives tomorrow." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-empty">
            <D1Result status="empty" label="Cart is empty" description="Add fresh groceries to start." />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('status-success').querySelector('.d1-result')).toHaveAttribute('role', 'status')
    await expect(canvas.getByTestId('status-error').querySelector('.d1-result')).toHaveAttribute('role', 'alert')
    await expect(canvas.getByTestId('status-warning').querySelector('.d1-result')).toHaveClass('d1-result--status--warning')
    await expect(canvas.getByTestId('status-info').querySelector('.d1-result')).toHaveClass('d1-result--status--info')
    await expect(canvas.getByTestId('status-empty').querySelector('.d1-result')).toHaveClass('d1-result--status--empty')
  }
}
export const ResultMediaAndExtra: Story = {
  name: 'Подзаголовок, дополнительное содержимое, действия и режимы',
  render: () => ({
    components: { D1Result },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Result
            status="success"
            bordered
            compact
            label="Order placed"
            subtitle="Order #2026-4812"
            description="Estimated delivery tomorrow between 10:00 and 14:00."
            data-testid="bordered-result"
          >
            <template #default>
              <div class="wiki-storybook-card">Total paid: $47.40</div>
            </template>
            <template #actions>
              <button class="wiki-storybook-button">Track order</button>
            </template>
          </D1Result>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('bordered-result')
    await expect(root).toHaveClass('d1-result--bordered')
    await expect(root).toHaveClass('d1-result--compact')
    await expect(root).toHaveTextContent('Order #2026-4812')
    await expect(root).toHaveTextContent('Total paid: $47.40')
    await expect(root).toHaveTextContent('Track order')
  }
}
export const ResultTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Result, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Result is-skeleton status="info" label="Loading order" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Result status="success" label="Ready" />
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
