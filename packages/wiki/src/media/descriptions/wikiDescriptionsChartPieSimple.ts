import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartPieSimple component properties
 *
 * Описания свойств компонента ChartPieSimple
 */
export const wikiDescriptionsChartPieSimple: StorybookComponentsDescriptionItem = {
  name: 'ChartPieSimple',
  description: {
    en: 'Standalone Pie and Donut proportion chart with dynamic center summary, interactive synchronized legend, keyboard navigation, adaptive layout, empty state, and skeleton loading',
    ru: 'Автономная круговая и кольцевая диаграмма с динамическим центром, интерактивной синхронизированной легендой, клавиатурной навигацией, адаптивностью, пустым состоянием и скелетоном'
  },
  possibilities: {
    en: [
      'solid Pie and Donut ring modes with customizable innerRadius, padAngle, and startAngle',
      'dynamic donut center displaying formatted total or currently hovered/active slice (plus #center slot)',
      'synchronized interactive legend (right or bottom) with keyboard navigation and select event',
      'adaptive viewport and container compact stacking',
      'empty dashed ring with localized textNoData and zero-duplication isSkeleton support'
    ],
    ru: [
      'круговой (Pie) и кольцевой (Donut) режимы с настройкой innerRadius, padAngle и startAngle',
      'динамический центр кольца с суммой или активным сегментом (и слотом #center)',
      'синхронизированная интерактивная легенда (справа или снизу) с навигацией с клавиатуры и событием select',
      'адаптивное перестроение по ширине экрана и контейнера',
      'пустое пунктирное кольцо с textNoData и встроенная поддержка скелетона isSkeleton'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      aria-label="Channel share"
      donut
      center-label="Total"
      :data="args.data ?? [{ label: 'Organic', value: 520 }, { label: 'Paid', value: 310 }, { label: 'Direct', value: 170 }]"
    />
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'figure')
await expect(component?.querySelectorAll('.design-component__slice').length).toBe(3)
await expect(component?.querySelectorAll('.design-component__legendItem').length).toBe(3)
  `,
  stories: [
    {
      id: 'ChartPieSimpleModes',
      name: {
        en: 'Pie and Donut modes',
        ru: 'Круговой и кольцевой режимы'
      },
      propsName: ['donut', 'legendPosition', 'centerLabel', 'data'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pie</div>
            <DesignComponent
              data-testid="pie-solid"
              aria-label="Solid pie chart"
              legend-position="bottom"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Donut</div>
            <DesignComponent
              data-testid="pie-donut"
              aria-label="Donut chart"
              donut
              center-label="Orders"
              legend-position="right"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
        </div>
      `,
      play: `
const solidElement = canvasElement.querySelector('[data-testid="pie-solid"]')
const donutElement = canvasElement.querySelector('[data-testid="pie-donut"]')
await expect(solidElement).toHaveClass('design-component--legendPosition--bottom')
await expect(solidElement?.querySelector('.design-component__center')).toBeNull()
await expect(donutElement).toHaveClass('design-component--donut')
await expect(donutElement?.querySelector('.design-component__centerLabel')?.textContent).toBe('Orders')
      `
    },
    {
      id: 'ChartPieSimpleEmptyAndSkeleton',
      name: {
        en: 'Empty state and Skeleton loading',
        ru: 'Пустое состояние и скелетон'
      },
      components: ['Skeleton'],
      propsName: ['data', 'textNoData', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <DesignComponent
              data-testid="pie-empty"
              aria-label="Empty pie chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <DesignSkeleton :active="true">
              <DesignComponent
                data-testid="pie-skeleton"
                aria-label="Loading pie chart"
                donut
                is-skeleton
                center-label="Loading"
                :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 50 }]"
              />
            </DesignSkeleton>
          </div>
        </div>
      `,
      play: `
const emptyElement = canvasElement.querySelector('[data-testid="pie-empty"]')
const skeletonElement = canvasElement.querySelector('[data-testid="pie-skeleton"]')
await expect(emptyElement).toHaveClass('design-component--empty')
await expect(emptyElement?.querySelector('.design-component__emptyLabel')?.textContent).toBe('No records')
await expect(skeletonElement?.querySelector('.design-component__visual')).toBeInTheDocument()
      `
    },
    {
      id: 'ChartPieSimpleTestInteractionAndSingleSlice',
      name: {
        en: 'Test: Legend selection interaction, single 100% slice, and non-interactive mode',
        ru: 'Тест: Выбор в легенде, один сегмент 100% и неинтерактивный режим'
      },
      propsName: ['interactive', 'showLegend', 'showPercent', 'innerRadius', 'padAngle', 'startAngle', 'data'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive donut</div>
            <DesignComponent
              data-testid="pie-interactive"
              aria-label="Interactive donut"
              donut
              center-label="All"
              :inner-radius="0.65"
              :pad-angle="2"
              :start-angle="-90"
              :data="[{ label: 'First', value: 70 }, { label: 'Second', value: 30 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">single slice, no legend</div>
            <DesignComponent
              data-testid="pie-single"
              aria-label="Single slice pie"
              :show-legend="false"
              :interactive="false"
              :data="[{ label: 'Only', value: 100 }]"
            />
          </div>
        </div>
      `,
      play: `
const interactiveElement = canvasElement.querySelector('[data-testid="pie-interactive"]')
const singleElement = canvasElement.querySelector('[data-testid="pie-single"]')
const secondLegend = interactiveElement?.querySelectorAll<HTMLButtonElement>('.design-component__legendItem')?.[1]
await expect(secondLegend).toBeInTheDocument()
if (secondLegend) {
  await userEvent.click(secondLegend)
  await expect(interactiveElement?.querySelector('.design-component__centerLabel')?.textContent).toBe('Second')
}
await expect(singleElement?.querySelectorAll('.design-component__slice').length).toBe(1)
await expect(singleElement?.querySelector('.design-component__legend')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartPieSimple'} type={'chartPieSimple'}/>

<StorybookDescriptions componentName={'ChartPieSimple'} type={'pieAndDonut'}/>
<Canvas of={Component.ChartPieSimpleModes}/>

<StorybookDescriptions componentName={'ChartPieSimple'} type={'emptyAndSkeleton'}/>
<Canvas of={Component.ChartPieSimpleEmptyAndSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChartPieSimple'} type={'event.select'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" aria-label="Share" donut center-label="Total" :data="[{ label: 'Organic', value: 60 }, { label: 'Paid', value: 40 }]"/>
</div>
    `,
    description: 'Standalone Pie and Donut proportion chart with dynamic center summary, interactive synchronized legend, keyboard navigation, select event, adaptive stacking, empty ring state, and skeleton loading.'
  }
}
