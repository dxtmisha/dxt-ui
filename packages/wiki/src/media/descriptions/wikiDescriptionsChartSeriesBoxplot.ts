import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartSeriesBoxplot component properties
 *
 * Описания свойств компонента ChartSeriesBoxplot
 */
export const wikiDescriptionsChartSeriesBoxplot: StorybookComponentsDescriptionItem = {
  name: 'ChartSeriesBoxplot',
  description: {
    en: 'Statistical box-and-whisker chart series displaying min, q1, median, q3, max quartiles and optional outlier markers',
    ru: 'Статистическая серия «ящик с усами» для отображения min, q1, median, q3, max и опциональных выбросов'
  },
  possibilities: {
    en: [
      'renders whiskers, caps, IQR box, median line, and outlier circle markers',
      'three box visual styles: tinted, filled, and outlined',
      'toggleable outlier display via showOutliers',
      'supports vertical (direction="x") and horizontal (direction="y") axes'
    ],
    ru: [
      'отображает усы, засечки, ящик IQR, линию медианы и маркеры выбросов',
      'три стиля заливки ящика: tinted, filled и outlined',
      'управление отображением выбросов через showOutliers',
      'поддержка вертикальной и горизонтальной ориентации'
    ]
  },
  render: `
    <div style="position: relative; width: 320px; height: 180px;">
      <DesignComponent
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 2"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }, { x: 2, min: 10, q1: 22, median: 38, q3: 54, max: 72, outliers: [4, 88] }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('aria-hidden', 'true')
await expect(component?.querySelectorAll('.design-component__box').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartSeriesBoxplotTestOutliersAndStyles',
      name: {
        en: 'Test: Box styles and outliers',
        ru: 'Тест: Стили ящика и выбросы'
      },
      propsName: ['boxStyle', 'showOutliers', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">filled + outliers</div>
            <DesignComponent
              data-testid="boxplot-test"
              :width="240"
              :height="140"
              box-style="filled"
              show-outliers
              :min-x="0"
              :max-x="1"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, min: 15, q1: 30, median: 48, q3: 65, max: 82, outliers: [96] }, { x: 1, min: 20, q1: 35, median: 55, q3: 72, max: 88, outliers: [8] }]"
            />
          </div>
        </div>
      `,
      play: `
const element = canvasElement.querySelector('[data-testid="boxplot-test"]')
await expect(element).toHaveClass('design-component--boxStyle--filled')
await expect(element?.querySelectorAll('.design-component__outlier').length).toBe(2)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartSeriesBoxplot'} type={'chartSeriesBoxplot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <DesignComponent v-bind="args" :width="240" :height="140" :min-x="0" :max-x="1" :min-y="0" :max-y="100" :data="[{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }]"/>
</div>
    `,
    description: 'Statistical box-and-whisker series showing quartiles (min, q1, median, q3, max) and outlier markers.'
  }
}
