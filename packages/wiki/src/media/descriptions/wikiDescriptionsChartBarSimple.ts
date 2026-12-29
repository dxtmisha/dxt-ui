import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartBarSimple component properties
 *
 * Описания свойств компонента ChartBarSimple
 */
export const wikiDescriptionsChartBarSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartBarSimple',
  description: {
    en: 'Lightweight HTML/flex proportional bar chart with vertical and horizontal orientations, automatic +N overflow collapsing, adaptive compact layout, empty state, and skeleton loading',
    ru: 'Лёгкая HTML/flex пропорциональная столбчатая диаграмма с вертикальной и горизонтальной ориентацией, автосворачиванием +N, адаптивностью, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'vertical column and horizontal row bar layouts via orientation',
      'automatic overflow collapsing into a +N aggregate bar based on maxItems, minBarWidth, and barGap',
      'formatted raw values, percentage mode (showPercent), and custom valueLabel strings',
      'adaptive compact layout, localized textNoData, custom #empty slot, clientOnly, and isSkeleton support'
    ],
    ru: [
      'вертикальная и горизонтальная ориентация столбцов через orientation',
      'автоматическое сворачивание остатка в +N по maxItems, minBarWidth и barGap',
      'форматированные значения, процентный режим (showPercent) и пользовательские подписи valueLabel',
      'адаптивный компактный режим, локализуемый textNoData, слот #empty, clientOnly и поддержка isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Quarterly revenue"
      :data="args.data ?? [{ label: 'Q1', value: 420 }, { label: 'Q2', value: 680 }, { label: 'Q3', value: 540 }, { label: 'Q4', value: 890 }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelectorAll('.design-component__item').length).toBe(4)
  `,
  stories: [
    {
      id: 'ChartBarSimpleOrientation',
      name: {
        en: 'Orientation and percentage labels',
        ru: 'Ориентация и отображение процентов'
      },
      propsName: ['orientation', 'showPercent', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <DesignComponent
              data-testid="bar-simple-vertical"
              aria-label="Vertical bar chart"
              orientation="vertical"
              :data="[{ label: 'Mon', value: 40 }, { label: 'Tue', value: 75 }, { label: 'Wed', value: 55 }, { label: 'Thu', value: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">horizontal + showPercent</div>
            <DesignComponent
              data-testid="bar-simple-horizontal"
              aria-label="Horizontal bar chart"
              orientation="horizontal"
              show-percent
              :data="[{ label: 'Direct', value: 50 }, { label: 'Search', value: 30 }, { label: 'Referral', value: 20 }]"
            />
          </div>
        </div>
      `,
      play: `
const verticalElement = canvasElement.querySelector('[data-testid="bar-simple-vertical"]')
const horizontalElement = canvasElement.querySelector('[data-testid="bar-simple-horizontal"]')
await expect(verticalElement).toHaveClass('design-component--orientation--vertical')
await expect(verticalElement?.querySelectorAll('.design-component__item').length).toBe(4)
await expect(horizontalElement).toHaveClass('design-component--orientation--horizontal')
await expect(horizontalElement?.querySelectorAll('.design-component__item').length).toBe(3)
await expect(horizontalElement?.querySelector('.design-component__valueLabel')?.textContent).toContain('%')
      `
    },
    {
      id: 'ChartBarSimpleEmptyAndSkeleton',
      name: {
        en: 'Empty state and Skeleton loading',
        ru: 'Пустое состояние и скелетон'
      },
      components: ['Skeleton'],
      propsName: ['data', 'textNoData', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <DesignComponent
              data-testid="bar-simple-empty"
              aria-label="Empty bar chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <DesignSkeleton :active="true">
              <DesignComponent
                data-testid="bar-simple-skeleton"
                aria-label="Loading bar chart"
                is-skeleton
                :data="[{ label: 'A', value: 45 }, { label: 'B', value: 80 }, { label: 'C', value: 60 }]"
              />
            </DesignSkeleton>
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="bar-simple-empty"]')
const skeletonElement = canvasElement.querySelector('[data-testid="bar-simple-skeleton"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('No records')
await expect(emptyElement?.querySelectorAll('.design-component__emptyBar').length).toBe(5)
await expect(skeletonElement?.querySelectorAll('.design-component__item').length).toBe(3)
      `
    },
    {
      id: 'ChartBarSimpleTestOverflowAndStates',
      name: {
        en: 'Test: Overflow collapsing, adaptive compact mode, custom empty slot, and clientOnly',
        ru: 'Тест: Сворачивание остатка, адаптивный компактный режим, слот empty и clientOnly'
      },
      propsName: ['maxItems', 'minBarWidth', 'barGap', 'width', 'adaptive', 'clientOnly', 'textChart', 'ariaLabel', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">maxItems: 3 + adaptive: compactAlways</div>
            <DesignComponent
              data-testid="bar-simple-overflow"
              text-chart="Overflow breakdown"
              adaptive="compactAlways"
              :max-items="3"
              :min-bar-width="32"
              :bar-gap="8"
              :width="320"
              :data="[{ label: 'A', value: 10 }, { label: 'B', value: 20 }, { label: 'C', value: 30 }, { label: 'D', value: 40 }, { label: 'E', value: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">custom #empty slot + clientOnly</div>
            <DesignComponent
              data-testid="bar-simple-slot"
              aria-label="Custom empty chart"
              client-only
              :data="[]"
            >
              <template #empty>
                <span data-testid="bar-simple-custom-empty">Custom empty placeholder</span>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
await waitFor(async () => {
  const overflowElement = canvasElement.querySelector('[data-testid="bar-simple-overflow"]')
  const slotElement = canvasElement.querySelector('[data-testid="bar-simple-slot"]')
  await expect(overflowElement).toHaveAttribute('aria-label', 'Overflow breakdown')
  await expect(overflowElement).toHaveClass('design-component--adaptive--compactAlways')
  const items = overflowElement?.querySelectorAll('.design-component__item')
  await expect(items?.length).toBe(3)
  await expect(items?.[2]?.querySelector('.design-component__label')?.textContent).toBe('+3')
  await expect(slotElement).toHaveClass('design-component--empty')
  await expect(slotElement?.querySelector('[data-testid="bar-simple-custom-empty"]')?.textContent).toBe('Custom empty placeholder')
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartBarSimple'} type={'chartBarSimple'}/>

<StorybookDescriptions componentName={'ChartBarSimple'} type={'orientation'}/>
<Canvas of={Component.ChartBarSimpleOrientation}/>

<StorybookDescriptions componentName={'ChartBarSimple'} type={'emptyAndSkeleton'}/>
<Canvas of={Component.ChartBarSimpleEmptyAndSkeleton}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Revenue" :data="[{ label: 'Q1', value: 40 }, { label: 'Q2', value: 75 }, { label: 'Q3', value: 55 }]"/>
</div>
    `,
    description: 'Lightweight HTML/flex proportional bar chart supporting vertical and horizontal orientations, automatic +N overflow collapsing, showPercent labels, adaptive compact modes, empty state, and skeleton loading.'
  }
}
