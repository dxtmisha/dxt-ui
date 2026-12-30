import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Result component properties
 *
 * Описания свойств компонента Result
 */
export const wikiDescriptionsResult: StorybookComponentsDescriptionItem = {
  name: 'Result',
  description: {
    en: 'Semantic outcome and empty-state screen for order confirmations, payment errors, warnings, info notices, and empty carts',
    ru: 'Семантический экран результата и пустого состояния для подтверждения заказа, ошибок оплаты, предупреждений и пустой корзины'
  },
  possibilities: {
    en: [
      'supports success, error, warning, info, and empty status variants',
      'assigns role="alert" for errors and role="status" with aria-live="polite" otherwise',
      'accepts custom icon, image, subtitle, description, default extra summary, and actions',
      'offers compact and bordered layout modifiers plus skeleton loading'
    ],
    ru: [
      'поддерживает статусы success, error, warning, info и empty',
      'устанавливает role="alert" для ошибок и role="status" с aria-live="polite" для остальных',
      'поддерживает пользовательские icon, image, subtitle, description, слот default и actions',
      'включает модификаторы compact, bordered и состояние скелетона'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      label="Order confirmed"
      subtitle="Order #2026-4812"
      description="Confirmation has been sent to your email."
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root).toHaveAttribute('role', 'status')
await expect(root).toHaveTextContent('Order confirmed')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'ResultStatuses',
      name: {
        en: 'Semantic statuses (success, error, warning, info, empty)',
        ru: 'Семантические статусы (success, error, warning, info, empty)'
      },
      propsName: ['status'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-success">
            <DesignComponent status="success" label="Payment received" description="Order #4812 is being prepared." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-error">
            <DesignComponent status="error" label="Payment failed" description="Your card was declined." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-warning">
            <DesignComponent status="warning" label="Low stock" description="Only 1 item remains." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-info">
            <DesignComponent status="info" label="Scheduled delivery" description="Courier arrives tomorrow." />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto" data-testid="status-empty">
            <DesignComponent status="empty" label="Cart is empty" description="Add fresh groceries to start." />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('status-success').querySelector('.design-component')).toHaveAttribute('role', 'status')
await expect(canvas.getByTestId('status-error').querySelector('.design-component')).toHaveAttribute('role', 'alert')
await expect(canvas.getByTestId('status-warning').querySelector('.design-component')).toHaveClass('design-component--status--warning')
await expect(canvas.getByTestId('status-info').querySelector('.design-component')).toHaveClass('design-component--status--info')
await expect(canvas.getByTestId('status-empty').querySelector('.design-component')).toHaveClass('design-component--status--empty')
      `
    },
    {
      id: 'ResultMediaAndExtra',
      name: {
        en: 'Subtitle, extra content, actions, compact, and bordered',
        ru: 'Подзаголовок, дополнительное содержимое, действия и режимы'
      },
      propsName: ['compact', 'bordered', 'subtitle'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('bordered-result')
await expect(root).toHaveClass('design-component--bordered')
await expect(root).toHaveClass('design-component--compact')
await expect(root).toHaveTextContent('Order #2026-4812')
await expect(root).toHaveTextContent('Total paid: $47.40')
await expect(root).toHaveTextContent('Track order')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'ResultTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton status="info" label="Loading order" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent status="success" label="Ready" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Result'} type={'result'}/>

<StorybookDescriptions componentName={'Result'} type={'statuses'}/>
<Canvas of={Component.ResultStatuses}/>

<StorybookDescriptions componentName={'Result'} type={'mediaAndExtra'}/>
<Canvas of={Component.ResultMediaAndExtra}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'actions'}/>
<StorybookDescriptions componentName={'Image'} type={'event.load'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Result'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent status="success" label="Order confirmed" description="Thank you for your purchase." />
</div>
    `,
    description: 'Semantic status and empty-state screen supporting success, error, warning, info, and empty variants with accessible live roles, custom media, extra summary, and actions.'
  }
}
