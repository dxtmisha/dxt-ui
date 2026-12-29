import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesLollipop component properties
 *
 * Описания свойств компонента ChartSeriesLollipop
 */
export const wikiDescriptionsChartSeriesLollipop: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesLollipop',
  description: {
    en: 'Cartesian lollipop and dumbbell chart series rendering stem lines with one or two endpoint markers, value labels, and focus scaling',
    ru: 'Декартова серия lollipop и dumbbell с тонкими ножками, одним или двумя маркерами, подписями значений и масштабированием фокуса'
  },
  possibilities: {
    en: [
      'scalar lollipop stems from baseline and two-dot dumbbell ranges via [min, max]',
      'three endpoint marker styles: filled, tinted, and outlined',
      'supports vertical (direction="x") and horizontal (direction="y") axes',
      'per-point palette override, value labels, and Chart focus integration'
    ],
    ru: [
      'обычный режим lollipop от базовой линии и dumbbell для диапазонов [min, max]',
      'три стиля маркеров: filled, tinted и outlined',
      'вертикальная (direction="x") и горизонтальная (direction="y") ориентация',
      'индивидуальная палитра точек, подписи значений и интеграция с фокусом Chart'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 35 }, { x: 1, y: 78 }, { x: 2, y: 52 }, { x: 3, y: 90 }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__stem').length).toBe(4)
  `,
  stories: [
    {
      id: 'ChartSeriesLollipopTestDumbbell',
      name: {
        en: 'Test: Dumbbell ranges and focus',
        ru: 'Тест: Диапазоны dumbbell и фокус'
      },
      propsName: ['focusIndex', 'pointStyle', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">dumbbell</div>
            <DesignComponent
              data-testid="lollipop-test"
              :width="240"
              :height="140"
              :focus-index="0"
              point-style="tinted"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [20, 65] }, { x: 1, y: [35, 85] }, { x: 2, y: [15, 50] }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="lollipop-test"]')
await expect(element?.querySelectorAll('.design-component__stem').length).toBe(3)
await expect(element?.querySelectorAll('.design-component__point--start').length).toBe(3)
await expect(element?.querySelectorAll('.design-component__point').length).toBe(6)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesLollipop'} type={'chartSeriesLollipop'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="100" :data="[{ x: 0, y: [25, 65] }, { x: 1, y: [40, 85] }, { x: 2, y: [20, 55] }]"/>
</div>
    `,
    description: 'Cartesian lollipop and dumbbell chart series supporting scalar values and [min, max] two-dot comparisons.'
  }
}
