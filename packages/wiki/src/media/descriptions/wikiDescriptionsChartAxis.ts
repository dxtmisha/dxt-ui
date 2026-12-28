import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartAxis component properties
 *
 * Описания свойств компонента ChartAxis
 */
export const wikiDescriptionsChartAxis: StorybookComponentsDescriptionItem = {
  name: 'ChartAxis',
  description: {
    en: 'Positioned horizontal and vertical axis tick labels with localized formatting and compact label support',
    ru: 'Позиционированные подписи делений горизонтальной и вертикальной осей с локализацией и компактным режимом'
  },
  possibilities: {
    en: [
      'horizontal (x) and vertical (y) axis orientation via axis',
      'explicit tick items overriding context ticks via items',
      'automatic ticks and custom gridLines label rendering',
      'numeric 0 preservation and null/empty label suppression',
      'configurable tick value rounding via tickRounding (default 0.1; 0 disables rounding)',
      'unique deduplicated keys for extreme padding or duplicate names'
    ],
    ru: [
      'горизонтальная (x) и вертикальная (y) ориентация через axis',
      'явные элементы делений через items поверх контекста',
      'автоматические деления и подписи пользовательских gridLines',
      'сохранение числового 0 и скрытие null/пустых подписей',
      'настраиваемое округление значений делений через tickRounding (по умолчанию 0.1; 0 отключает округление)',
      'уникальные ключи при крайних отступах или дублирующихся именах'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 120px; padding: 16px;">
      <DesignComponent
        v-bind="args"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :tick-count-x="args.tickCountX ?? 5"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
const items = component?.querySelectorAll('.design-component__item')
await expect(items?.length).toBeGreaterThan(0)
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartAxisDirection',
      name: {
        en: 'Axis orientation',
        ru: 'Направление оси'
      },
      propsName: ['axis', 'minX', 'maxX', 'minY', 'maxY', 'tickCountX', 'tickCountY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: x</div>
            <DesignComponent
              data-testid="axis-direction-x"
              axis="x"
              :min-x="0"
              :max-x="100"
              :tick-count-x="5"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: y</div>
            <DesignComponent
              data-testid="axis-direction-y"
              axis="y"
              :min-y="0"
              :max-y="100"
              :tick-count-y="4"
              style="height: 100%;"
            />
          </div>
        </div>
      `,
      play: `
const axisX = canvasElement.querySelector('[data-testid="axis-direction-x"]')
const axisY = canvasElement.querySelector('[data-testid="axis-direction-y"]')

await expect(axisX).toHaveClass('design-component--axis--x')
await expect(axisY).toHaveClass('design-component--axis--y')
await expect(axisX?.querySelectorAll('.design-component__item').length).toBe(5)
await expect(axisY?.querySelectorAll('.design-component__item').length).toBe(4)
await expect(axisY?.textContent).toMatch(/33[.,]3/)
await expect(axisY?.textContent).toMatch(/66[.,]7/)
      `
    },
    {
      id: 'ChartAxisCustomItems',
      name: {
        en: 'Custom items',
        ru: 'Пользовательские элементы'
      },
      propsName: ['axis', 'items'],
      setup: `
      const axisItems = [
        { key: 'zero', label: 0, position: '0%', priority: true },
        { key: 'hidden-null', label: null, position: '25%' },
        { key: 'hidden-empty', label: '', position: '35%' },
        { key: 'middle', label: 'Mid', labelShort: 'M', position: '50%' },
        { key: 'end', label: 'May', labelShort: 'M', labelSecondary: '2026', position: '100%', priority: true }
      ]
      return { axisItems }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">explicit items (0, short, secondary)</div>
            <DesignComponent
              data-testid="axis-custom-items"
              axis="x"
              :items="axisItems"
              style="width: 100%;"
            />
          </div>
        </div>
      `,
      play: `
const axis = canvasElement.querySelector('[data-testid="axis-custom-items"]')
const items = axis?.querySelectorAll('.design-component__item')
await expect(items?.length).toBe(3)
await expect(items?.[0]?.querySelector('.design-component__value .design-component__label')?.textContent).toBe('0')
await expect(items?.[2]?.querySelector('.design-component__secondary')?.textContent).toBe('2026')
await expect(items?.[2]?.querySelector('.design-component__value')).toHaveAttribute('data-chart-label-priority', 'true')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartAxisTestScaleAndGridLines',
      name: {
        en: 'Test: Scale bounds, padding, stacked props, and custom gridLines',
        ru: 'Тест: Границы шкалы, отступы, stacked и пользовательские gridLines'
      },
      propsName: [
        'axis',
        'width',
        'height',
        'resolution',
        'direction',
        'minX',
        'maxX',
        'minY',
        'maxY',
        'paddingX',
        'paddingY',
        'paddingTop',
        'tickCountX',
        'tickCountY',
        'tickRounding',
        'stackedX',
        'stackedY',
        'gridLines'
      ],
      setup: `
      const customGridLines = [
        { name: 'target', y: 50, label: 'Target', labelSecondary: 'Goal' },
        { name: 'hidden', y: 75, label: 'Hidden', showLabel: false }
      ]
      return { customGridLines }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis=y + gridLines + padding</div>
            <DesignComponent
              data-testid="axis-test-grid"
              axis="y"
              direction="x"
              :width="300"
              :height="160"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="5"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
              :grid-lines="customGridLines"
              style="height: 100%;"
            />
          </div>
        </div>
      `,
      play: `
const axis = canvasElement.querySelector('[data-testid="axis-test-grid"]')
const text = axis?.textContent ?? ''
await expect(axis).toHaveClass('design-component--axis--y')
await expect(text).toContain('Target')
await expect(text).toContain('Goal')
await expect(text).not.toContain('Hidden')
      `
    },
    {
      id: 'ChartAxisTestBoundariesAndPriority',
      name: {
        en: 'Test: Extreme paddingX=50 and duplicate keys deduplication',
        ru: 'Тест: Крайний paddingX=50 и дедупликация повторяющихся ключей'
      },
      propsName: ['axis', 'paddingX', 'tickCountX', 'items'],
      setup: `
      const duplicateItems = [
        { key: 'dup', label: 0, position: '0%', priority: true },
        { key: 'dup', label: 100, position: '100%' }
      ]
      return { duplicateItems }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">paddingX=50 ticks</div>
            <DesignComponent
              data-testid="axis-test-pad50"
              axis="x"
              :min-x="0"
              :max-x="100"
              :padding-x="50"
              :tick-count-x="4"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">duplicate keys</div>
            <DesignComponent
              data-testid="axis-test-dup"
              axis="x"
              :items="duplicateItems"
              style="width: 100%;"
            />
          </div>
        </div>
      `,
      play: `
const pad50 = canvasElement.querySelector('[data-testid="axis-test-pad50"]')
const dup = canvasElement.querySelector('[data-testid="axis-test-dup"]')
await expect(pad50?.querySelectorAll('.design-component__item').length).toBe(4)
await expect(dup?.querySelectorAll('.design-component__item').length).toBe(2)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartAxis'} type={'chartAxis'}/>

<StorybookDescriptions componentName={'ChartAxis'} type={'axisDirection'}/>
<Canvas of={Component.ChartAxisDirection}/>

<StorybookDescriptions componentName={'ChartAxis'} type={'customItems'}/>
<Canvas of={Component.ChartAxisCustomItems}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; padding: 16px;">
  <DesignComponent v-bind="args" axis="x" :min-x="0" :max-x="100" :tick-count-x="4" style="width: 100%;"/>
</div>
    `,
    description: 'Decorative axis tick label layer (aria-hidden="true") for charts. Supports axis (x|y), explicit items with compact/secondary/priority labels, tickRounding (default 0.1, 0 disables rounding), and scale/gridLines inheritance.'
  }
}
