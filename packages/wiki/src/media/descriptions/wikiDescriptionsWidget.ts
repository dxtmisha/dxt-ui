import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Widget component properties
 *
 * Описания свойств компонента Widget
 */
export const wikiDescriptionsWidget: StorybookComponentsDescriptionItem = {
  name: 'Widget',
  description: {
    en: 'An empty slot of a widget grid with a place and a size in cells',
    ru: 'Пустой слот сетки виджетов с местом и размером в ячейках'
  },
  possibilities: {
    en: [
      'place and size in grid cells',
      'own values for every breakpoint without JavaScript',
      'editing mark and resize handle'
    ],
    ru: [
      'место и размер в ячейках сетки',
      'свои значения для каждой точки перелома без JavaScript',
      'отметка редактирования и маркер изменения размера'
    ]
  },
  render: `
    <DesignComponent v-bind="args" style="min-height: 96px;">Widget</DesignComponent>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component__body')).toHaveTextContent('Widget')
  `,
  stories: [
    {
      id: 'WidgetPlacement',
      name: {
        en: 'Place and size',
        ru: 'Место и размер'
      },
      propsName: ['x', 'y', 'width', 'height'],
      components: ['WidgetGrid'],
      template: `
        <DesignWidgetGrid :columns="4" cell-height="64">
          <DesignComponent value="sales" :x="1" :y="0" :width="2" :height="2">Sales</DesignComponent>
          <DesignComponent value="orders">Orders</DesignComponent>
        </DesignWidgetGrid>
      `,
      play: `
const sales = canvasElement.querySelector<HTMLElement>('[data-value="sales"]')!
await expect(sales.style.getPropertyValue('--design-component-sys-x')).toBe('1')
await expect(sales.style.getPropertyValue('--design-component-sys-y')).toBe('0')
await expect(sales.style.getPropertyValue('--design-component-sys-width')).toBe('2')
await expect(sales.style.getPropertyValue('--design-component-sys-height')).toBe('2')
const orders = canvasElement.querySelector<HTMLElement>('[data-value="orders"]')!
await expect(orders.style.getPropertyValue('--design-component-sys-x')).toBe('')
      `
    },
    {
      id: 'WidgetAdaptive',
      name: {
        en: 'Values for breakpoints',
        ru: 'Значения для точек перелома'
      },
      propsName: ['adaptive'],
      components: ['WidgetGrid'],
      template: `
        <DesignWidgetGrid :columns="4" cell-height="64">
          <DesignComponent value="chart" :width="4" :adaptive="{ md: { width: 2 }, lg: { width: 1, x: 3 } }">Chart</DesignComponent>
        </DesignWidgetGrid>
      `,
      play: `
const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
await expect(chart.style.getPropertyValue('--design-component-sys-width')).toBe('4')
await expect(chart.style.getPropertyValue('--design-component-sys-width-md')).toBe('2')
await expect(chart.style.getPropertyValue('--design-component-sys-width-lg')).toBe('1')
await expect(chart.style.getPropertyValue('--design-component-sys-x-lg')).toBe('3')
      `
    },
    {
      id: 'WidgetEditing',
      name: {
        en: 'Editing mark',
        ru: 'Отметка редактирования'
      },
      propsName: ['editing', 'resizable', 'textWidgetResize'],
      template: `
        <DesignComponent editing resizable text-widget-resize="Change size" style="min-height: 96px;">Widget</DesignComponent>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--editing')
await expect(canvasElement.querySelector('.design-component__handle')).toHaveAttribute('aria-label', 'Change size')
      `
    },
    {
      id: 'WidgetTestAttributes',
      name: {
        en: 'Test: Tag, identifier and the handle without editing',
        ru: 'Тест: Тег, идентификатор и маркер без редактирования'
      },
      propsName: ['tag', 'value', 'editing', 'resizable', 'width'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent tag="section" value="news" width="3">News</DesignComponent>
          <DesignComponent data-testid="resizable" resizable>Resizable</DesignComponent>
          <DesignComponent data-testid="editing" editing>Editing</DesignComponent>
        </div>
      `,
      play: `
const news = canvasElement.querySelector<HTMLElement>('[data-value="news"]')!
await expect(news.tagName).toBe('SECTION')
await expect(news.style.getPropertyValue('--design-component-sys-width')).toBe('3')
await expect(canvasElement.querySelector('[data-testid="resizable"] .design-component__handle')).toBeNull()
await expect(canvasElement.querySelector('[data-testid="editing"] .design-component__handle')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.Widget}/>
<Controls />

<StorybookDescriptions componentName={'Widget'} type={'widget'}/>

<StorybookDescriptions componentName={'Widget'} type={'placement'}/>
<Canvas of={Component.WidgetPlacement}/>

<StorybookDescriptions componentName={'Widget'} type={'adaptive'}/>
<Canvas of={Component.WidgetAdaptive}/>

<StorybookDescriptions componentName={'Widget'} type={'editing'}/>
<Canvas of={Component.WidgetEditing}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent value="sales" :width="2">Sales</DesignComponent>
</div>
    `,
    description: 'Empty slot of a widget grid: x, y, width, height in cells and adaptive overrides for breakpoints.'
  }
}
