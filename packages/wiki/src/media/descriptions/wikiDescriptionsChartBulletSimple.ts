import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartBulletSimple component properties
 *
 * Описания свойств компонента ChartBulletSimple
 */
export const wikiDescriptionsChartBulletSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartBulletSimple',
  description: {
    en: 'Lightweight HTML/flex KPI bullet chart comparing actual progress against vertical target benchmarks and qualitative threshold ranges with adaptive mode, empty state, and skeleton support',
    ru: 'Лёгкий HTML/flex KPI-индикатор «факт vs план» с вертикальным маркером цели, фоновыми зонами, адаптивным режимом, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'actual value bar paired with vertical target benchmark line and automatic --achieved state',
      'optional qualitative threshold background ranges',
      'accessible meter semantics (role="meter" with aria-valuemin/max/now)',
      'size presets (sm, md, lg), adaptive compact mode, empty silhouette, and isSkeleton support'
    ],
    ru: [
      'полоса факта с вертикальной отметкой цели и автоматическим состоянием --achieved',
      'опциональные фоновые зоны пороговых значений (ranges)',
      'доступная семантика role="meter" с aria-valuemin/max/now',
      'размеры (sm, md, lg), адаптивный компактный режим, пустое состояние и isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Quarterly KPIs"
      :data="args.data ?? [{ label: 'Revenue', value: 92, target: 80, max: 100, ranges: [50, 80, 100] }, { label: 'Signups', value: 64, target: 85, max: 100, ranges: [40, 75, 100] }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelectorAll('.design-component__item').length).toBe(2)
await expect(component?.querySelectorAll('.design-component__target').length).toBe(2)
  `,
  stories: [
    {
      id: 'ChartBulletSimpleSizesAndRanges',
      name: {
        en: 'Sizes and qualitative ranges',
        ru: 'Размеры и фоновые зоны'
      },
      propsName: ['size', 'showTarget', 'showPercent', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm</div>
            <DesignComponent
              data-testid="bullet-sm"
              aria-label="Small bullet KPI"
              size="sm"
              :data="[{ label: 'SLA Uptime', value: 98, target: 95, max: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg + ranges</div>
            <DesignComponent
              data-testid="bullet-lg"
              aria-label="Large bullet KPI with ranges"
              size="lg"
              :data="[{ label: 'Budget', value: 72, target: 85, max: 100, ranges: [50, 80, 100] }]"
            />
          </div>
        </div>
      `,
      play: `
const smallElement = canvasElement.querySelector('[data-testid="bullet-sm"]')
const largeElement = canvasElement.querySelector('[data-testid="bullet-lg"]')
await expect(smallElement).toHaveClass('design-component--size--sm')
await expect(smallElement?.querySelector('.design-component__item')).toHaveClass('design-component--achieved')
await expect(largeElement).toHaveClass('design-component--size--lg')
await expect(largeElement?.querySelectorAll('.design-component__range').length).toBe(3)
      `
    },
    {
      id: 'ChartBulletSimpleTestEmptyAndOptions',
      name: {
        en: 'Test: Empty state, hidden target, and skeleton classes',
        ru: 'Тест: Пустое состояние, скрытая цель и классы скелетона'
      },
      propsName: ['data', 'showTarget', 'textNoData', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <DesignComponent
              data-testid="bullet-empty"
              aria-label="Empty bullet KPI"
              text-no-data="No KPI targets"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">no target</div>
            <DesignComponent
              data-testid="bullet-no-target"
              aria-label="Bullet without target"
              :show-target="false"
              :data="[{ label: 'Tasks', value: 60, target: 80, max: 100 }]"
            />
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="bullet-empty"]')
const noTargetElement = canvasElement.querySelector('[data-testid="bullet-no-target"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('No KPI targets')
await expect(noTargetElement?.querySelector('.design-component__target')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartBulletSimple'} type={'chartBulletSimple'}/>

<StorybookDescriptions componentName={'ChartBulletSimple'} type={'sizesAndRanges'}/>
<Canvas of={Component.ChartBulletSimpleSizesAndRanges}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="KPI" :data="[{ label: 'Revenue', value: 88, target: 80, max: 100, ranges: [50, 80, 100] }]"/>
</div>
    `,
    description: 'Lightweight HTML/flex KPI bullet chart comparing actual values against vertical target markers and qualitative threshold ranges with meter ARIA semantics, adaptive compact mode, empty state, and skeleton loading.'
  }
}
