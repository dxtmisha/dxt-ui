import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Widget from './D1Widget.vue'
import { WidgetWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1WidgetGrid from '../WidgetGrid/D1WidgetGrid.vue'
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Widget',
  component: D1Widget,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: WidgetWikiStorybook.getDescription()
      }
    }
  },
  argTypes: WidgetWikiStorybook.getWiki(),
  args: WidgetWikiStorybook.getValues()
} satisfies Meta<typeof D1Widget>

export default meta

type Story = StoryObj<typeof meta>

export const Widget: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Widget },
    setup: () => ({ args }),
    template: `
      <D1Widget v-bind="args" style="min-height: 96px;">Widget</D1Widget>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-widget__body')).toHaveTextContent('Widget')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const WidgetPlacement: Story = {
  name: 'Место и размер',
  render: () => ({
    components: { D1Widget, D1WidgetGrid },
    template: `
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="sales" :x="1" :y="0" :width="2" :height="2">Sales</D1Widget>
          <D1Widget value="orders">Orders</D1Widget>
        </D1WidgetGrid>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const sales = canvasElement.querySelector<HTMLElement>('[data-value="sales"]')!
    await expect(sales.style.getPropertyValue('--d1-widget-sys-x')).toBe('1')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-y')).toBe('0')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-width')).toBe('2')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-height')).toBe('2')
    const orders = canvasElement.querySelector<HTMLElement>('[data-value="orders"]')!
    await expect(orders.style.getPropertyValue('--d1-widget-sys-x')).toBe('')
  }
}
export const WidgetAdaptive: Story = {
  name: 'Значения для точек перелома',
  render: () => ({
    components: { D1Widget, D1WidgetGrid },
    template: `
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="chart" :width="4" :adaptive="{ md: { width: 2 }, lg: { width: 1, x: 3 } }">Chart</D1Widget>
        </D1WidgetGrid>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width')).toBe('4')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width-md')).toBe('2')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width-lg')).toBe('1')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-x-lg')).toBe('3')
  }
}
export const WidgetEditing: Story = {
  name: 'Отметка редактирования',
  render: () => ({
    components: { D1Widget },
    template: `
        
        <D1Widget editing resizable text-widget-resize="Change size" style="min-height: 96px;">Widget</D1Widget>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-widget')).toHaveClass('d1-widget--editing')
    await expect(canvasElement.querySelector('.d1-widget__handle')).toHaveAttribute('aria-label', 'Change size')
  }
}
export const WidgetTestAttributes: Story = {
  name: 'Тест: Тег, идентификатор и маркер без редактирования',
  render: () => ({
    components: { D1Widget },
    template: `
        
        <div class="wiki-storybook-group">
          <D1Widget tag="section" value="news" width="3">News</D1Widget>
          <D1Widget data-testid="resizable" resizable>Resizable</D1Widget>
          <D1Widget data-testid="editing" editing>Editing</D1Widget>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const news = canvasElement.querySelector<HTMLElement>('[data-value="news"]')!
    await expect(news.tagName).toBe('SECTION')
    await expect(news.style.getPropertyValue('--d1-widget-sys-width')).toBe('3')
    await expect(canvasElement.querySelector('[data-testid="resizable"] .d1-widget__handle')).toBeNull()
    await expect(canvasElement.querySelector('[data-testid="editing"] .d1-widget__handle')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
