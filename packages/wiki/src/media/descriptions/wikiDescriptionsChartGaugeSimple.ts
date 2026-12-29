import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartGaugeSimple component properties
 *
 * Описания свойств компонента ChartGaugeSimple
 */
export const wikiDescriptionsChartGaugeSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartGaugeSimple',
  description: {
    en: 'Standalone KPI speedometer gauge (arch, semicircle, circle) and multi-ring concentric radial bar progress chart with target markers, adaptive compact mode, empty state, and skeleton support',
    ru: 'Автономный спидометр KPI (arch, semicircle, circle) и многокольцевой радиальный прогресс с целевыми метками, адаптивностью, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'three sweep geometries: arch (260°), semicircle (180°), and circle (360°)',
      'single-KPI mode with target tick mark or multi-ring concentric radial bars with legend',
      'interactive hover, keyboard navigation, and select event',
      'adaptive compact mode, unified empty state, and skeleton loading'
    ],
    ru: [
      'три формы дуги: arch (260°), semicircle (180°) и circle (360°)',
      'одиночный режим KPI с меткой цели или многокольцевые прогресс-бары с легендой',
      'интерактивное выделение, навигация с клавиатуры и событие select',
      'адаптивный компактный режим, единое пустое состояние и скелетон'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :value="args.value ?? 76"
      :target="args.target ?? 85"
      :label="args.label ?? 'CPU Load'"
      :unit="args.unit ?? '%'"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelectorAll('.design-component__arc').length).toBe(1)
await expect(component?.querySelector('.design-component__centerValue')).toHaveTextContent('76%')
  `,
  stories: [
    {
      id: 'ChartGaugeSimpleTestRadialAndEmpty',
      name: {
        en: 'Test: Multi-ring radial bars and empty state',
        ru: 'Тест: Многокольцевые дуги и пустое состояние'
      },
      propsName: ['shape', 'data', 'textNoData'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">radial rings</div>
            <DesignComponent
              data-testid="gauge-radial"
              shape="circle"
              :data="[{ label: 'Move', value: 82, unit: '%' }, { label: 'Exercise', value: 64, unit: '%' }, { label: 'Stand', value: 91, unit: '%' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty</div>
            <DesignComponent
              data-testid="gauge-empty"
              text-no-data="No metrics"
            />
          </div>
        </div>
      `,
      play: `
const radial = canvasElement.querySelector('[data-testid="gauge-radial"]')
const empty = canvasElement.querySelector('[data-testid="gauge-empty"]')
await expect(radial?.querySelectorAll('.design-component__arc').length).toBe(3)
await expect(radial?.querySelectorAll('.design-component__legendItem').length).toBe(3)
await expect(empty?.querySelector('.design-component__emptyLabel')).toHaveTextContent('No metrics')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartGaugeSimple'} type={'chartGaugeSimple'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :value="76" :target="85" label="CPU Load" unit="%"/>
</div>
    `,
    description: 'Standalone KPI speedometer gauge (arch|semicircle|circle) and multi-ring radial progress bar chart with target marker, adaptive mode, empty state, and skeleton support.'
  }
}
