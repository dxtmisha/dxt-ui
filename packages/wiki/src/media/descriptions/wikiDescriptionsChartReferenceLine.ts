import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartReferenceLine component properties
 *
 * Описания свойств компонента ChartReferenceLine
 */
export const wikiDescriptionsChartReferenceLine: StorybookComponentsDescriptionItem = {
  name: 'ChartReferenceLine',
  description: {
    en: 'Horizontal reference threshold lines with configurable stroke style and vertically centered badge labels',
    ru: 'Горизонтальные пороговые линии-направляющие с настраиваемым стилем и центрированными бейджами-подписями'
  },
  possibilities: {
    en: [
      'solid, dashed, and dotted stroke styles via lineStyle',
      'optional centered angled badge labels via showLabel',
      'numeric 0 preservation and empty string suppression',
      'automatic series registration and cleanup inside Chart context'
    ],
    ru: [
      'стили solid, dashed и dotted через lineStyle',
      'опциональные центрированные бейджи-подписи через showLabel',
      'сохранение числового 0 и скрытие пустых строк',
      'автоматическая регистрация и очистка серии в контексте Chart'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 140px;">
      <DesignComponent
        v-bind="args"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 60, label: 'Target' }]"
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
      id: 'ChartReferenceLineStyle',
      name: {
        en: 'Line style',
        ru: 'Стиль линии'
      },
      propsName: ['lineStyle', 'data', 'minY', 'maxY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <DesignComponent
              data-testid="ref-style-solid"
              line-style="solid"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Solid' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <DesignComponent
              data-testid="ref-style-dashed"
              line-style="dashed"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dashed' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <DesignComponent
              data-testid="ref-style-dotted"
              line-style="dotted"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dotted' }]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="ref-style-solid"]')).toHaveClass('design-component--lineStyle--solid')
await expect(canvasElement.querySelector('[data-testid="ref-style-dashed"]')).toHaveClass('design-component--lineStyle--dashed')
await expect(canvasElement.querySelector('[data-testid="ref-style-dotted"]')).toHaveClass('design-component--lineStyle--dotted')
      `
    },
    {
      id: 'ChartReferenceLineLabels',
      name: {
        en: 'Threshold labels',
        ru: 'Подписи порогов'
      },
      propsName: ['showLabel', 'data', 'minY', 'maxY'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: true</div>
            <DesignComponent
              data-testid="ref-label-on"
              :show-label="true"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Limit' }, { x: 0, y: 20, label: 0 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: false</div>
            <DesignComponent
              data-testid="ref-label-off"
              :show-label="false"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Hidden' }]"
            />
          </div>
        </div>
      `,
      play: `
const labelOn = canvasElement.querySelector('[data-testid="ref-label-on"]')
const labelOff = canvasElement.querySelector('[data-testid="ref-label-off"]')
await expect(labelOn?.querySelectorAll('.design-component__label').length).toBe(2)
await expect(labelOn?.textContent).toContain('0')
await expect(labelOff?.querySelectorAll('.design-component__label').length).toBe(0)
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartReferenceLineTestScaleAndBoundaries',
      name: {
        en: 'Test: Empty labels, name, label, and scale props',
        ru: 'Тест: Пустые подписи, name, label и параметры шкалы'
      },
      propsName: [
        'name',
        'label',
        'data',
        'palette',
        'showLabel',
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
        'stackedX',
        'stackedY',
        'gridLines'
      ],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty label suppressed</div>
            <DesignComponent
              data-testid="ref-test-boundary"
              name="sla"
              label="SLA"
              palette="warning"
              direction="x"
              :width="320"
              :height="140"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :tick-count-x="2"
              :tick-count-y="2"
              stacked-x
              stacked-y
              :data="[{ x: 0, y: 50, label: '' }, { x: 0, y: 80, label: 'Max' }]"
            />
          </div>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('[data-testid="ref-test-boundary"]')
await expect(component?.querySelectorAll('.design-component__item').length).toBe(2)
await expect(component?.querySelectorAll('.design-component__label').length).toBe(1)
await expect(component?.querySelector('.design-component__label')?.textContent).toBe('Max')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartReferenceLine'} type={'chartReferenceLine'}/>

<StorybookDescriptions componentName={'ChartReferenceLine'} type={'lineStyle'}/>
<Canvas of={Component.ChartReferenceLineStyle}/>

<StorybookDescriptions componentName={'ChartReferenceLine'} type={'labels'}/>
<Canvas of={Component.ChartReferenceLineLabels}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 120px;">
  <DesignComponent v-bind="args" :min-y="0" :max-y="100" :data="[{ x: 0, y: 60, label: 'Goal' }]"/>
</div>
    `,
    description: 'Decorative horizontal reference threshold line layer (aria-hidden="true") with lineStyle (solid|dashed|dotted), showLabel, and centered angled badge labels.'
  }
}
