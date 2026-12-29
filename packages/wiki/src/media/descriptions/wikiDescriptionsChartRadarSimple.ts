import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartRadarSimple component properties
 *
 * Описания свойств компонента ChartRadarSimple
 */
export const wikiDescriptionsChartRadarSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartRadarSimple',
  description: {
    en: 'Standalone polar radar / spider chart with polygon or circular web grids, multi-series translucent fills, vertex points, interactive legend, adaptive layout, empty state, and skeleton loading',
    ru: 'Автономная радарная диаграмма («паутинка») с многоугольной или круговой сеткой, полупрозрачными областями, вершинами, интерактивной легендой, адаптивностью и скелетоном'
  },
  possibilities: {
    en: [
      'polygon or circular concentric web grids with radial spokes and axis labels',
      'multi-series polygons with tinted, soft, or none area styles and optional vertex points',
      'interactive series hover/focus dimming, keyboard navigation, and select event',
      'adaptive compact layout, unified empty state, and skeleton loading'
    ],
    ru: [
      'многоугольная или круговая концентрическая сетка с лучами и подписями осей',
      'многосерийные многоугольники со стилями заливки tinted, soft и none и маркерами вершин',
      'интерактивное выделение серий, клавиатурная навигация и событие select',
      'адаптивная компактная вёрстка, пустое состояние и скелетон'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :axes="args.axes ?? [{ label: 'Speed' }, { label: 'Quality' }, { label: 'UX' }, { label: 'Security' }, { label: 'Scale' }]"
      :data="args.data ?? [{ name: 'current', label: 'Current', values: [78, 86, 72, 84, 68] }, { name: 'target', label: 'Target', values: [92, 94, 88, 90, 85] }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelectorAll('.design-component__series').length).toBe(2)
await expect(component?.querySelectorAll('.design-component__axisLabel').length).toBe(5)
  `,
  stories: [
    {
      id: 'ChartRadarSimpleTestCircleGridAndEmpty',
      name: {
        en: 'Test: Circular web grid and empty state',
        ru: 'Тест: Круговая сетка и пустое состояние'
      },
      propsName: ['gridShape', 'areaStyle', 'axes', 'data', 'textNoData'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">circle grid</div>
            <DesignComponent
              data-testid="radar-circle"
              grid-shape="circle"
              area-style="soft"
              :axes="[{ label: 'A' }, { label: 'B' }, { label: 'C' }, { label: 'D' }]"
              :data="[{ name: 's1', label: 'Profile', values: [70, 90, 60, 80] }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty</div>
            <DesignComponent
              data-testid="radar-empty"
              :axes="[]"
              :data="[]"
              text-no-data="No radar data"
            />
          </div>
        </div>
      `,
      play: `
const circle = canvasElement.querySelector('[data-testid="radar-circle"]')
const empty = canvasElement.querySelector('[data-testid="radar-empty"]')
await expect(circle?.querySelectorAll('circle.design-component__grid').length).toBe(4)
await expect(empty?.querySelector('.design-component__emptyLabel')).toHaveTextContent('No radar data')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartRadarSimple'} type={'chartRadarSimple'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :axes="[{ label: 'Speed' }, { label: 'Quality' }, { label: 'UX' }, { label: 'Security' }]" :data="[{ name: 'current', label: 'Current', values: [80, 90, 75, 85] }]"/>
</div>
    `,
    description: 'Standalone polar radar / spider chart comparing multi-dimensional series across radial axes with polygon/circle web grids and interactive legend.'
  }
}
