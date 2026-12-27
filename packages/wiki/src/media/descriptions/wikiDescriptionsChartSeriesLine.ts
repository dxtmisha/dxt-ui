import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesLine component properties
 *
 * Описания свойств компонента ChartSeriesLine
 */
export const wikiDescriptionsChartSeriesLine: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesLine',
  description: {
    en: 'SVG line chart series with Bezier/linear curves, gradient area fills, point markers, value labels, and empty state',
    ru: 'Серия линейного SVG-графика с кривыми Безье/ломаными, градиентной заливкой, точками, подписями и пустым состоянием'
  },
  possibilities: {
    en: [
      'smooth Bezier and linear curve modes with toggleable area fill',
      'lineSize (sm, md, lg, xl), lineStyle (solid, dashed, dotted), and mutedStroke',
      'five visual variants (default, muted, ghost, subtle, solid)',
      'independent pointVisibility and labelVisibility modes',
      'two-stop paletteGradient stroke and deterministic SSR-safe gradient IDs'
    ],
    ru: [
      'плавная кривая Безье и ломаная линия с отключаемой заливкой',
      'толщина lineSize (sm, md, lg, xl), стиль lineStyle (solid, dashed, dotted) и mutedStroke',
      'пять вариантов отображения (default, muted, ghost, subtle, solid)',
      'независимые режимы pointVisibility и labelVisibility',
      'двухцветный градиент paletteGradient и SSR-безопасные ID градиентов'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 10"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelector('.design-component__path')).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartSeriesLineCurveAndArea',
      name: {
        en: 'Curve and area fill',
        ru: 'Тип кривой и заливка области'
      },
      propsName: ['curve', 'showArea', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">smooth + area</div>
            <DesignComponent
              data-testid="line-smooth"
              curve="smooth"
              :show-area="true"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">linear + no area</div>
            <DesignComponent
              data-testid="line-linear"
              curve="linear"
              :show-area="false"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      `,
      play: `
const smooth = canvasElement.querySelector('[data-testid="line-smooth"]')
const linear = canvasElement.querySelector('[data-testid="line-linear"]')
await expect(smooth?.querySelector('.design-component__path')?.getAttribute('d')).toContain('C')
await expect(smooth?.querySelector('.design-component__area')).toBeInTheDocument()
await expect(linear?.querySelector('.design-component__path')?.getAttribute('d')).toContain('L')
await expect(linear?.querySelector('.design-component__area')).toBeNull()
      `
    },
    {
      id: 'ChartSeriesLineStylesAndSizes',
      name: {
        en: 'Line styles and sizes',
        ru: 'Стили и толщина линии'
      },
      propsName: ['lineStyle', 'lineSize', 'mutedStroke', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed + lg</div>
            <DesignComponent
              data-testid="line-dashed-lg"
              line-style="dashed"
              line-size="lg"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted + xl + mutedStroke</div>
            <DesignComponent
              data-testid="line-dotted-xl"
              line-style="dotted"
              line-size="xl"
              muted-stroke
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
const dashed = canvasElement.querySelector('[data-testid="line-dashed-lg"]')
const dotted = canvasElement.querySelector('[data-testid="line-dotted-xl"]')
await expect(dashed).toHaveClass('design-component--lineStyle--dashed')
await expect(dashed).toHaveClass('design-component--lineSize--lg')
await expect(dotted).toHaveClass('design-component--lineStyle--dotted')
await expect(dotted).toHaveClass('design-component--lineSize--xl')
await expect(dotted).toHaveClass('design-component--mutedStroke')
      `
    },
    {
      id: 'ChartSeriesLineVariants',
      name: {
        en: 'Variants',
        ru: 'Варианты отображения'
      },
      propsName: ['variant', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">default</div>
            <DesignComponent
              data-testid="line-var-default"
              variant="default"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <DesignComponent
              data-testid="line-var-solid"
              variant="solid"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">subtle</div>
            <DesignComponent
              data-testid="line-var-subtle"
              variant="subtle"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="line-var-default"]')).toHaveClass('design-component--variant--default')
await expect(canvasElement.querySelector('[data-testid="line-var-solid"]')).toHaveClass('design-component--variant--solid')
await expect(canvasElement.querySelector('[data-testid="line-var-subtle"]')).toHaveClass('design-component--variant--subtle')
await expect(canvasElement.querySelectorAll('[data-testid="line-var-subtle"] [data-chart-label="true"]').length).toBe(0)
      `
    },
    {
      id: 'ChartSeriesLinePointsAndLabels',
      name: {
        en: 'Points and labels',
        ru: 'Точки и подписи'
      },
      propsName: ['pointVisibility', 'labelVisibility', 'width', 'height', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge points & labels</div>
            <DesignComponent
              data-testid="line-edge"
              point-visibility="edge"
              label-visibility="edge"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <DesignComponent
              data-testid="line-none"
              point-visibility="none"
              label-visibility="none"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
const edge = canvasElement.querySelector('[data-testid="line-edge"]')
const none = canvasElement.querySelector('[data-testid="line-none"]')
await expect(edge?.querySelectorAll('circle').length).toBe(2)
await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
await expect(none?.querySelectorAll('circle').length).toBe(0)
await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
      `
    },
    {
      id: 'ChartSeriesLineEmptyState',
      name: {
        en: 'Empty state',
        ru: 'Пустое состояние'
      },
      propsName: ['data', 'emptyHeight', 'emptyInset', 'width', 'height'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty data</div>
            <DesignComponent
              data-testid="line-empty"
              :width="280"
              :height="180"
              :empty-height="28"
              :empty-inset="12"
              :data="[]"
            />
          </div>
        </div>
      `,
      play: `
const empty = canvasElement.querySelector('[data-testid="line-empty"]')
await expect(empty).toHaveClass('design-component--empty')
await expect(empty?.querySelectorAll('rect.design-component__empty').length).toBe(2)
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartSeriesLineTestDirectionAndGradient',
      name: {
        en: 'Test: Vertical direction, paletteGradient, muted/ghost variants, and focusIndex',
        ru: 'Тест: Направление y, paletteGradient, варианты muted/ghost и focusIndex'
      },
      propsName: [
        'name',
        'label',
        'data',
        'palette',
        'paletteGradient',
        'direction',
        'variant',
        'focusIndex',
        'width',
        'height',
        'resolution',
        'minX',
        'maxX',
        'minY',
        'maxY',
        'paddingX',
        'paddingY',
        'paddingTop',
        'tickCountX',
        'tickCountY',
        'stackedX',
        'stackedY',
        'gridLines'
      ],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction=y + gradient + focus</div>
            <DesignComponent
              data-testid="line-test-gradient"
              name="trend"
              label="Trend"
              direction="y"
              variant="muted"
              :palette-gradient="['blue', 'teal']"
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="10"
              :data="[{ x: 20, y: 0 }, { x: 80, y: 5 }, { x: 40, y: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">ghost + sm</div>
            <DesignComponent
              data-testid="line-test-ghost"
              variant="ghost"
              line-size="sm"
              palette="teal"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 70 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      `,
      play: `
const grad = canvasElement.querySelector('[data-testid="line-test-gradient"]')
const ghost = canvasElement.querySelector('[data-testid="line-test-ghost"]')
await expect(grad).toHaveClass('design-component--direction--y')
await expect(grad?.querySelectorAll('linearGradient').length).toBe(2)
await expect(grad?.querySelectorAll('.design-component__point--focus').length).toBe(1)
await expect(ghost).toHaveClass('design-component--variant--ghost')
await expect(ghost).toHaveClass('design-component--lineSize--sm')
      `
    },
    {
      id: 'ChartSeriesLineTestBoundariesAndFocus',
      name: {
        en: 'Test: Standalone without width/height omits viewBox and uses percent circle coordinates',
        ru: 'Тест: Автономный режим без width/height пропускает viewBox и использует проценты для точек'
      },
      propsName: ['data', 'minX', 'maxX', 'minY', 'maxY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <DesignComponent
              data-testid="line-test-standalone"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :data="[{ x: 0, y: 20 }, { x: 10, y: 80 }]"
            />
          </div>
        </div>
      `,
      play: `
const standalone = canvasElement.querySelector('[data-testid="line-test-standalone"]')
const svgs = standalone?.querySelectorAll('svg')
await expect(svgs?.[0]).not.toHaveAttribute('viewBox')
await expect(svgs?.[1]).not.toHaveAttribute('viewBox')
await expect(standalone?.querySelector('circle')).toHaveAttribute('cx', '0%')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesLine'} type={'chartSeriesLine'}/>

<StorybookDescriptions componentName={'ChartSeriesLine'} type={'curveAndArea'}/>
<Canvas of={Component.ChartSeriesLineCurveAndArea}/>

<StorybookDescriptions componentName={'ChartSeriesLine'} type={'lineStylesAndSizes'}/>
<Canvas of={Component.ChartSeriesLineStylesAndSizes}/>

<StorybookDescriptions componentName={'ChartSeriesLine'} type={'variants'}/>
<Canvas of={Component.ChartSeriesLineVariants}/>

<StorybookDescriptions componentName={'ChartSeriesLine'} type={'pointsAndLabels'}/>
<Canvas of={Component.ChartSeriesLinePointsAndLabels}/>

<StorybookDescriptions componentName={'ChartSeriesLine'} type={'emptyState'}/>
<Canvas of={Component.ChartSeriesLineEmptyState}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="10" :min-y="0" :max-y="100" :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"/>
</div>
    `,
    description: 'Decorative SVG line series (aria-hidden="true") supporting smooth/linear curves, area fills, lineSize/lineStyle/mutedStroke, five variants, paletteGradient, points/labels visibility, and empty state.'
  }
}
