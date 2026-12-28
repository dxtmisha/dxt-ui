import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSparkline component properties
 *
 * Описания свойств компонента ChartSparkline
 */
export const wikiDescriptionsChartSparkline: StorybookComponentsDescriptionItem = {
  name: 'ChartSparkline',
  description: {
    en: 'Compact axis-free inline trend chart supporting line, area gradient, and mini-bar variants with curves, point highlights, empty state, and skeleton support',
    ru: 'Компактный мини-график тренда без осей с вариантами line, area и bar, режимами кривой, подсветкой точек, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'three visualization variants: line, area (with gradient fill), and bar',
      'smooth, linear, and step curves with solid, dashed, and dotted stroke styles',
      'optional end-point and min/max point highlights',
      'compact sm, md, and lg preset dimensions',
      'built-in empty baseline and zero-duplication isSkeleton loading support'
    ],
    ru: [
      'три варианта визуализации: line, area (с градиентом) и bar',
      'кривые smooth, linear, step и стили solid, dashed, dotted',
      'опциональная подсветка конечной точки и экстремумов min/max',
      'компактные пресеты размеров sm, md и lg',
      'встроенное пустое состояние и поддержка скелетона isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Trend sparkline"
      :data="args.data ?? [12, 18, 15, 24, 21, 32, 29, 38]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'img')
await expect(component?.querySelector('.design-component__path')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'ChartSparklineVariants',
      name: {
        en: 'Variants (line, area, bar)',
        ru: 'Варианты (line, area, bar)'
      },
      propsName: ['variant', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">line</div>
            <DesignComponent
              data-testid="sparkline-line"
              aria-label="Line sparkline"
              variant="line"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">area</div>
            <DesignComponent
              data-testid="sparkline-area"
              aria-label="Area sparkline"
              variant="area"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar</div>
            <DesignComponent
              data-testid="sparkline-bar"
              aria-label="Bar sparkline"
              variant="bar"
              :data="[10, 16, 13, 24, 20, 30]"
            />
          </div>
        </div>
      `,
      play: `
const lineElement = canvasElement.querySelector('[data-testid="sparkline-line"]')
const areaElement = canvasElement.querySelector('[data-testid="sparkline-area"]')
const barElement = canvasElement.querySelector('[data-testid="sparkline-bar"]')
await expect(lineElement?.querySelector('.design-component__path')).toBeInTheDocument()
await expect(areaElement?.querySelector('.design-component__area')).toBeInTheDocument()
await expect(barElement?.querySelectorAll('.design-component__bar').length).toBe(6)
      `
    },
    {
      id: 'ChartSparklineCurvesAndStyles',
      name: {
        en: 'Curves, line styles, and sizes',
        ru: 'Кривые, стили линии и размеры'
      },
      propsName: ['curve', 'lineStyle', 'size', 'showMinMax', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">linear + dashed + sm</div>
            <DesignComponent
              data-testid="sparkline-linear"
              aria-label="Linear dashed sparkline"
              curve="linear"
              line-style="dashed"
              size="sm"
              :data="[5, 14, 9, 22, 18]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">step + dotted + lg + minMax</div>
            <DesignComponent
              data-testid="sparkline-stepped"
              aria-label="Step dotted sparkline"
              curve="step"
              line-style="dotted"
              size="lg"
              show-min-max
              :data="[5, 14, 9, 22, 18]"
            />
          </div>
        </div>
      `,
      play: `
const linearElement = canvasElement.querySelector('[data-testid="sparkline-linear"]')
const steppedElement = canvasElement.querySelector('[data-testid="sparkline-stepped"]')
await expect(linearElement).toHaveClass('design-component--lineStyle--dashed')
await expect(linearElement).toHaveClass('design-component--size--sm')
await expect(steppedElement).toHaveClass('design-component--lineStyle--dotted')
await expect(steppedElement).toHaveClass('design-component--size--lg')
await expect(steppedElement?.querySelectorAll('.design-component__point').length).toBe(3)
      `
    },
    {
      id: 'ChartSparklineTestEmptyAndSkeleton',
      name: {
        en: 'Test: Empty state, explicit min/max bounds, and skeleton classes',
        ru: 'Тест: Пустое состояние, границы min/max и классы скелетона'
      },
      propsName: ['data', 'min', 'max', 'showEndPoint', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <DesignComponent
              data-testid="sparkline-empty"
              aria-label="Empty sparkline"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bounds + no end point</div>
            <DesignComponent
              data-testid="sparkline-bounds"
              aria-label="Bounded sparkline"
              :min="0"
              :max="100"
              :show-end-point="false"
              is-skeleton
              :data="[20, 50, 80]"
            />
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="sparkline-empty"]')
const boundedElement = canvasElement.querySelector('[data-testid="sparkline-bounds"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLine')).toBeInTheDocument()
await expect(boundedElement?.querySelectorAll('.design-component__point').length).toBe(0)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSparkline'} type={'chartSparkline'}/>

<StorybookDescriptions componentName={'ChartSparkline'} type={'variants'}/>
<Canvas of={Component.ChartSparklineVariants}/>

<StorybookDescriptions componentName={'ChartSparkline'} type={'curvesAndStyles'}/>
<Canvas of={Component.ChartSparklineCurvesAndStyles}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Trend" variant="area" :data="[12, 18, 15, 26, 22, 34]"/>
</div>
    `,
    description: 'Compact inline sparkline chart supporting line, area gradient, and mini-bar variants with smooth/linear/step curves, solid/dashed/dotted stroke patterns, sm/md/lg sizes, empty baseline, and skeleton loading.'
  }
}
