import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1WidgetGrid from './D1WidgetGrid.vue'
import { WidgetGridWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Widget from '../Widget/D1Widget.vue'
import { ref } from 'vue'
import type { WidgetGridChange, WidgetGridExpose, WidgetGridItem, WidgetGridMode } from '@dxtmisha/constructor/WidgetGrid'
import { expect, within, userEvent, waitFor, fireEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/WidgetGrid',
  component: D1WidgetGrid,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: WidgetGridWikiStorybook.getDescription()
      }
    }
  },
  argTypes: WidgetGridWikiStorybook.getWiki(),
  args: WidgetGridWikiStorybook.getValues()
} satisfies Meta<typeof D1WidgetGrid>

export default meta

type Story = StoryObj<typeof meta>

export const WidgetGrid: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1WidgetGrid },
    setup: () => ({ args }),
    template: `
      <D1WidgetGrid v-bind="args" :list="[{ value: 'sales', width: 4, height: 2 }, { value: 'orders', width: 4 }, { value: 'news', width: 4 }]" cell-height="96">
      <template #item="{ item }">{{ item.value }}</template>
    </D1WidgetGrid>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-widgetGrid__widget').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const WidgetGridVModel: Story = {
  name: 'Список виджетов',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([
        { value: 'sales', label: 'Sales', width: 2 },
        { value: 'orders', label: 'Orders', width: 2 }
      ])
      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ list.map(item => item.value).join(', ') }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64">
            <template #item="{ item }">{{ item.label }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
    await waitFor(() => expect(canvas.getByText('orders, sales')).toBeInTheDocument())
  }
}
export const WidgetGridModes: Story = {
  name: 'Режимы расположения',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const modes: WidgetGridMode[] = ['auto', 'dense', 'free', 'rows', 'compact']
      const mode = ref<WidgetGridMode>('free')
      const list = [
        { value: 'first', x: 0, y: 2, width: 2 },
        { value: 'second', x: 2, y: 0, width: 2 }
      ]
      return { modes, mode, list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button v-for="item in modes" :key="item" type="button" class="wiki-storybook-button" @click="mode = item">{{ item }}</button>
          </div>
          <D1WidgetGrid :list="list" :mode="mode" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = () => canvasElement.querySelector('[data-value="first"]')!.getAttribute('style')

    await expect(first()).toMatch(/-widget-sys-y: 2;/)
    await userEvent.click(canvas.getByRole('button', { name: 'compact' }))
    await waitFor(() => expect(first()).toMatch(/-widget-sys-y: 0;/))
    await userEvent.click(canvas.getByRole('button', { name: 'auto' }))
    await waitFor(() => expect(first()).not.toMatch(/-widget-sys-y/))
  }
}
export const WidgetGridSize: Story = {
  name: 'Размер сетки',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [{ value: 'one' }, { value: 'two' }, { value: 'three' }]
      return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1WidgetGrid data-testid="fixed" :list="list" :columns="6" :rows="2" cell-height="square" :gap="8">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <D1WidgetGrid data-testid="automatic" :list="list" columns="auto" :cell-width="120" :cell-height="64">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const read = (id: string, name: string) => canvasElement
      .querySelector<HTMLElement>('[data-testid="' + id + '"] .d1-widgetGrid__body')!
      .style.getPropertyValue('--d1-widgetGrid-sys-' + name)

    await expect(read('fixed', 'columns')).toBe('6')
    await expect(read('fixed', 'rows')).toBe('2')
    await expect(read('fixed', 'gap')).toBe('8px')
    await expect(read('automatic', 'repeat')).toBe('auto-fill')
    await expect(read('automatic', 'cellHeight')).toBe('64px')
  }
}
export const WidgetGridAdaptive: Story = {
  name: 'Настройки для точек перелома',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [
        { value: 'one', adaptive: { lg: { width: 2 } } },
        { value: 'two' }
      ]
      return { list }
    },
    template: `
        
        <D1WidgetGrid :list="list" :columns="2" cell-height="64" :adaptive="{ md: { columns: 4 }, lg: { columns: 6 } }">
          <template #item="{ item }">{{ item.value }}</template>
        </D1WidgetGrid>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const body = canvasElement.querySelector<HTMLElement>('.d1-widgetGrid__body')!

    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns')).toBe('2')
    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns-md')).toBe('4')
    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns-lg')).toBe('6')
  }
}
export const WidgetGridEditing: Story = {
  name: 'Редактирование',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([
        { value: 'chart', label: 'Chart', x: 0, y: 0, width: 2, maxWidth: 3 },
        { value: 'pinned', label: 'Pinned', x: 3, y: 0, static: true }
      ])
      return { list }
    },
    template: `
        
        <D1WidgetGrid v-model:list="list" editable mode="free" :columns="4" cell-height="64">
          <template #item="{ item }">{{ item.label }} {{ item.width ?? 1 }}x{{ item.height ?? 1 }}</template>
        </D1WidgetGrid>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
    const pinned = canvasElement.querySelector<HTMLElement>('[data-value="pinned"]')!

    await expect(chart).toHaveAttribute('tabindex', '0')
    await expect(pinned).not.toHaveAttribute('tabindex')
    await expect(chart.querySelector('[data-handle="resize"]')).toBeInTheDocument()
    await expect(pinned.querySelector('[data-handle="resize"]')).toBeNull()

    await fireEvent.keyDown(chart, { key: 'ArrowRight', shiftKey: true })
    await waitFor(() => expect(canvas.getByText('Chart 3x1')).toBeInTheDocument())
  }
}
export const WidgetGridCollision: Story = {
  name: 'Наложение',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const toList = (): WidgetGridItem[] => [
        { value: 'first', x: 0, y: 0, width: 2 },
        { value: 'second', x: 2, y: 0, width: 2 }
      ]
      const push = ref(toList())
      const prevent = ref(toList())
      const read = (list: WidgetGridItem[]) => list.map(item => item.value + ' ' + item.x + ':' + item.y).join(', ')
      return { push, prevent, read }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="push-places">{{ read(push) }}</div>
          <D1WidgetGrid data-testid="push" v-model:list="push" editable mode="free" collision="push" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <div class="wiki-storybook-card" data-testid="prevent-places">{{ read(prevent) }}</div>
          <D1WidgetGrid data-testid="prevent" v-model:list="prevent" editable mode="free" collision="prevent" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const press = async (grid: string) => fireEvent.keyDown(
      canvasElement.querySelector('[data-testid="' + grid + '"] [data-value="first"]')!,
      { key: 'ArrowRight' }
    )

    await press('push')
    await waitFor(() => expect(canvas.getByTestId('push-places')).toHaveTextContent('first 1:0, second 2:1'))
    await press('prevent')
    await expect(canvas.getByTestId('prevent-places')).toHaveTextContent('first 0:0, second 2:0')
  }
}
export const WidgetGridEventChange: Story = {
  name: 'Событие изменения',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([{ value: 'sales' }, { value: 'orders' }])
      const message = ref('No event')
      const onChange = (data: WidgetGridChange) => {
        message.value = data.type + ' ' + data.value
      }
      return { list, message, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64" @change="onChange">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
    await waitFor(() => expect(canvas.getByText('move sales')).toBeInTheDocument())
  }
}
export const WidgetGridMethods: Story = {
  name: 'Методы',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const grid = ref<WidgetGridExpose>()
      const list = ref<WidgetGridItem[]>([{ value: 'sales', x: 0, y: 0 }])
      return { grid, list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="grid?.move('sales', 2, 0)">Move</button>
            <button type="button" class="wiki-storybook-button" @click="grid?.resize('sales', 2, 2)">Resize</button>
          </div>
          <div class="wiki-storybook-card">{{ list[0].x }}:{{ list[0].y }} {{ list[0].width ?? 1 }}x{{ list[0].height ?? 1 }}</div>
          <D1WidgetGrid ref="grid" v-model:list="list" mode="free" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Move' }))
    await waitFor(() => expect(canvas.getByText('2:0 1x1')).toBeInTheDocument())
    await userEvent.click(canvas.getByRole('button', { name: 'Resize' }))
    await waitFor(() => expect(canvas.getByText('2:0 2x2')).toBeInTheDocument())
  }
}
export const WidgetGridSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1WidgetGrid, D1Widget },
    template: `
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="static" :width="2">Static widget</D1Widget>
        </D1WidgetGrid>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-value="static"]')).toHaveTextContent('Static widget')
  }
}
export const WidgetGridTestTexts: Story = {
  name: 'Тест: Подсказка клавиатуры, подпись маркера и атрибуты виджетов',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [{ value: 'sales' }]
      return { list }
    },
    template: `
        
        <D1WidgetGrid
          :list="list"
          editable
          text-widget-hint="Arrows move the widget"
          text-widget-resize="Change size"
          :widget-attrs="{ 'data-testid': 'shared' }"
          cell-height="64"
        />
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const widget = canvas.getByTestId('shared')

    await expect(canvas.getByText('Arrows move the widget')).toHaveAttribute('id', widget.getAttribute('aria-describedby'))
    await expect(widget.querySelector('[data-handle="resize"]')).toHaveAttribute('aria-label', 'Change size')
  }
}
// :story-items [!] System label / Системная метка
