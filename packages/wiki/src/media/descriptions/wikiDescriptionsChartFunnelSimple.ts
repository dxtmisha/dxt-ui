import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartFunnelSimple component properties
 *
 * Описания свойств компонента ChartFunnelSimple
 */
export const wikiDescriptionsChartFunnelSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartFunnelSimple',
  description: {
    en: 'Lightweight HTML/flex conversion funnel chart with automatic step-to-step conversion badges, center or start alignment, adaptive compact mode, empty state, and skeleton support',
    ru: 'Лёгкая HTML/flex воронка конверсии с авто-расчётом процента перехода, выравниванием по центру или краю, адаптивностью, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'automatic proportional scaling and step-to-step conversion percentage calculation',
      'center pyramid and start-aligned layouts via align prop',
      'toggleable conversion badges (showConversion) and total share percentages (showPercent)',
      'adaptive compact mode, tapering empty silhouette with textNoData, and isSkeleton support'
    ],
    ru: [
      'автоматическое пропорциональное масштабирование и расчёт конверсии между этапами',
      'выравнивание пирамидой (center) или по началу (start)',
      'управление отображением конверсии (showConversion) и общей доли (showPercent)',
      'адаптивный компактный режим, силуэт пустого состояния и поддержка isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Checkout funnel"
      :data="args.data ?? [{ label: 'Visits', value: 1000 }, { label: 'Cart', value: 520 }, { label: 'Checkout', value: 260 }, { label: 'Paid', value: 130 }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelectorAll('.design-component__item').length).toBe(4)
await expect(component?.querySelectorAll('.design-component__conversion').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartFunnelSimpleAlignment',
      name: {
        en: 'Alignment and conversion display',
        ru: 'Выравнивание и отображение конверсии'
      },
      propsName: ['align', 'showConversion', 'showPercent', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <DesignComponent
              data-testid="funnel-center"
              aria-label="Centered funnel"
              align="center"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start + no conversion</div>
            <DesignComponent
              data-testid="funnel-start"
              aria-label="Start-aligned funnel"
              align="start"
              :show-conversion="false"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
        </div>
      `,
      play: `
const centerElement = canvasElement.querySelector('[data-testid="funnel-center"]')
const startElement = canvasElement.querySelector('[data-testid="funnel-start"]')
await expect(centerElement).toHaveClass('design-component--align--center')
await expect(centerElement?.querySelectorAll('.design-component__conversion').length).toBe(2)
await expect(startElement).toHaveClass('design-component--align--start')
await expect(startElement?.querySelectorAll('.design-component__conversion').length).toBe(0)
      `
    },
    {
      id: 'ChartFunnelSimpleTestEmptyAndAdaptive',
      name: {
        en: 'Test: Empty state, custom textNoData, adaptive compact, and skeleton',
        ru: 'Тест: Пустое состояние, textNoData, компактный режим и скелетон'
      },
      propsName: ['data', 'textNoData', 'adaptive', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <DesignComponent
              data-testid="funnel-empty"
              aria-label="Empty funnel"
              text-no-data="No stages"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compactAlways</div>
            <DesignComponent
              data-testid="funnel-compact"
              aria-label="Compact funnel"
              adaptive="compactAlways"
              :data="[{ label: 'A', value: 100 }, { label: 'B', value: 40 }]"
            />
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="funnel-empty"]')
const compactElement = canvasElement.querySelector('[data-testid="funnel-compact"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelectorAll('.design-component__emptyBar').length).toBe(4)
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('No stages')
await expect(compactElement).toHaveClass('design-component--adaptive--compactAlways')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartFunnelSimple'} type={'chartFunnelSimple'}/>

<StorybookDescriptions componentName={'ChartFunnelSimple'} type={'alignment'}/>
<Canvas of={Component.ChartFunnelSimpleAlignment}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Funnel" :data="[{ label: 'Visits', value: 1000 }, { label: 'Signups', value: 420 }, { label: 'Paid', value: 140 }]"/>
</div>
    `,
    description: 'Lightweight HTML/flex conversion funnel chart with automatic step-to-step conversion rates, center/start alignment, adaptive compact mode, empty silhouette state, and skeleton loading.'
  }
}
