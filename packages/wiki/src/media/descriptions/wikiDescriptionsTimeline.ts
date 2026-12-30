import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Timeline component properties
 *
 * Описания свойств компонента Timeline
 */
export const wikiDescriptionsTimeline: StorybookComponentsDescriptionItem = {
  name: 'Timeline',
  description: {
    en: 'Semantic chronological event list for order tracking, delivery updates, and status histories with vertical/horizontal layouts and pending node',
    ru: 'Семантический список событий для трекинга доставки и истории статусов с вертикальной/горизонтальной раскладкой и ожидающим узлом'
  },
  possibilities: {
    en: [
      'renders semantic <ol>, <li>, <time>, and aria-current="step" markup',
      'vertical and horizontal directions with start, alternate, and end alignments',
      'six semantic statuses (default, active, success, warning, error, muted) and custom icons',
      'reverse order toggle, pulsing pending indicator, compact density, and skeleton support'
    ],
    ru: [
      'отрисовывает семантическую разметку <ol>, <li>, <time> и aria-current="step"',
      'направления vertical и horizontal, выравнивания start, alternate и end',
      'шесть семантических статусов (default, active, success, warning, error, muted) и иконки',
      'обратный порядок reverse, пульсирующий узел pending, compact и скелетон'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :items="[
        { label: 'Order placed', timestamp: '09:15', status: 'success' },
        { label: 'Packed at warehouse', timestamp: '11:40', status: 'active' },
        { label: 'Out for delivery', status: 'muted' }
      ]"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root?.tagName).toBe('OL')
await expect(root?.querySelectorAll('li').length).toBe(3)
await expect(root?.querySelector('[aria-current="step"]')).toHaveTextContent('Packed at warehouse')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'TimelineAlignments',
      name: {
        en: 'Alignments (start, alternate, end) and horizontal',
        ru: 'Выравнивание (start, alternate, end) и горизонтальный режим'
      },
      propsName: ['align', 'direction'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="timeline-alternate">
            <DesignComponent
              align="alternate"
              :items="[
                { label: 'Ordered', timestamp: '10:00', status: 'success' },
                { label: 'Packed', timestamp: '12:30', status: 'success' },
                { label: 'In transit', timestamp: '15:00', status: 'active' }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="timeline-horizontal">
            <DesignComponent
              direction="horizontal"
              :items="[
                { label: 'Placed', timestamp: 'Day 1', status: 'success' },
                { label: 'Shipped', timestamp: 'Day 2', status: 'active' },
                { label: 'Delivered', timestamp: 'Day 3', status: 'muted' }
              ]"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('timeline-alternate').querySelector('.design-component')).toHaveClass('design-component--align--alternate')
await expect(canvas.getByTestId('timeline-horizontal').querySelector('.design-component')).toHaveClass('design-component--direction--horizontal')
      `
    },
    {
      id: 'TimelinePendingAndReverse',
      name: {
        en: 'Pending node, reverse order, and compact mode',
        ru: 'Ожидающий узел, обратный порядок и компактность'
      },
      propsName: ['pending', 'reverse', 'compact'],
      template: `
        <div class="wiki-storybook-card" data-testid="timeline-pending">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('timeline-pending').querySelector('.design-component')
await expect(root).toHaveClass('design-component--compact')
await expect(root?.querySelector('.design-component__pending')).toHaveTextContent('Waiting for courier pickup...')
await expect(root?.querySelectorAll('li')[0]).toHaveTextContent('Waiting for courier pickup...')
await expect(root?.querySelectorAll('li')[1]).toHaveTextContent('Ready for pickup')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'TimelineTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton :items="[{ label: 'Ordered', status: 'success' }]" />
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent :items="[{ label: 'Ordered', status: 'success' }]" />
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
<StorybookDescriptions componentName={'Timeline'} type={'timeline'}/>

<StorybookDescriptions componentName={'Timeline'} type={'alignments'}/>
<Canvas of={Component.TimelineAlignments}/>

<StorybookDescriptions componentName={'Timeline'} type={'pendingAndReverse'}/>
<Canvas of={Component.TimelinePendingAndReverse}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Timeline'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :items="[{ label: 'Ordered', timestamp: '09:15', status: 'success' }, { label: 'In transit', timestamp: '14:20', status: 'active' }]" />
</div>
    `,
    description: 'Semantic chronological timeline for delivery tracking and order history with vertical/horizontal directions, start/alternate/end alignments, status nodes, reverse order, and pending indicator.'
  }
}
