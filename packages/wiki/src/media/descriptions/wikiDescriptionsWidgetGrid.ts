import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for WidgetGrid component properties
 *
 * Описания свойств компонента WidgetGrid
 */
export const wikiDescriptionsWidgetGrid: StorybookComponentsDescriptionItem = {
  name: 'WidgetGrid',
  description: {
    en: 'A grid of widgets with automatic and manual arrangement, which the user can move and resize',
    ru: 'Сетка виджетов с автоматическим и ручным расположением, которые пользователь может перемещать и менять в размере'
  },
  possibilities: {
    en: [
      'arrangement modes auto, dense, free, rows and compact',
      'fixed or automatic columns and rows, square cells',
      'own settings and places for breakpoints',
      'moving and resizing by pointer, touch, two taps and keyboard',
      'saving through v-model:list'
    ],
    ru: [
      'режимы расположения auto, dense, free, rows и compact',
      'постоянные или автоматические колонки и строки, квадратные ячейки',
      'свои настройки и места для точек перелома',
      'перемещение и изменение размера указателем, касанием, двумя нажатиями и клавиатурой',
      'сохранение через v-model:list'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ value: 'sales', width: 4, height: 2 }, { value: 'orders', width: 4 }, { value: 'news', width: 4 }]" cell-height="96">
      <template #item="{ item }">{{ item.value }}</template>
    </DesignComponent>
  `,
  play: `
await expect(canvasElement.querySelectorAll('.design-component__widget').length).toBe(3)
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { WidgetGridChange, WidgetGridExpose, WidgetGridItem, WidgetGridMode } from \'@dxtmisha/constructor/WidgetGrid\''
  ],
  stories: [
    {
      id: 'WidgetGridVModel',
      name: {
        en: 'List of widgets',
        ru: 'Список виджетов'
      },
      propsName: ['list', 'editable'],
      setup: `
const list = ref<WidgetGridItem[]>([
  { value: 'sales', label: 'Sales', width: 2 },
  { value: 'orders', label: 'Orders', width: 2 }
])
return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ list.map(item => item.value).join(', ') }}</div>
          <DesignComponent v-model:list="list" editable :columns="4" cell-height="64">
            <template #item="{ item }">{{ item.label }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
await waitFor(() => expect(canvas.getByText('orders, sales')).toBeInTheDocument())
      `
    },
    {
      id: 'WidgetGridModes',
      name: {
        en: 'Arrangement modes',
        ru: 'Режимы расположения'
      },
      propsName: ['mode'],
      setup: `
const modes: WidgetGridMode[] = ['auto', 'dense', 'free', 'rows', 'compact']
const mode = ref<WidgetGridMode>('free')
const list = [
  { value: 'first', x: 0, y: 2, width: 2 },
  { value: 'second', x: 2, y: 0, width: 2 }
]
return { modes, mode, list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button v-for="item in modes" :key="item" type="button" class="wiki-storybook-button" @click="mode = item">{{ item }}</button>
          </div>
          <DesignComponent :list="list" :mode="mode" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const first = () => canvasElement.querySelector('[data-value="first"]')!.getAttribute('style')

await expect(first()).toMatch(/-widget-sys-y: 2;/)
await userEvent.click(canvas.getByRole('button', { name: 'compact' }))
await waitFor(() => expect(first()).toMatch(/-widget-sys-y: 0;/))
await userEvent.click(canvas.getByRole('button', { name: 'auto' }))
await waitFor(() => expect(first()).not.toMatch(/-widget-sys-y/))
      `
    },
    {
      id: 'WidgetGridSize',
      name: {
        en: 'Size of the grid',
        ru: 'Размер сетки'
      },
      propsName: ['columns', 'rows', 'cellHeight', 'cellWidth', 'gap'],
      setup: `
const list = [{ value: 'one' }, { value: 'two' }, { value: 'three' }]
return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent data-testid="fixed" :list="list" :columns="6" :rows="2" cell-height="square" :gap="8">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
          <DesignComponent data-testid="automatic" :list="list" columns="auto" :cell-width="120" :cell-height="64">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const read = (id: string, name: string) => canvasElement
  .querySelector<HTMLElement>('[data-testid="' + id + '"] .design-component__body')!
  .style.getPropertyValue('--design-component-sys-' + name)

await expect(read('fixed', 'columns')).toBe('6')
await expect(read('fixed', 'rows')).toBe('2')
await expect(read('fixed', 'gap')).toBe('8px')
await expect(read('automatic', 'repeat')).toBe('auto-fill')
await expect(read('automatic', 'cellHeight')).toBe('64px')
      `
    },
    {
      id: 'WidgetGridAdaptive',
      name: {
        en: 'Settings for breakpoints',
        ru: 'Настройки для точек перелома'
      },
      propsName: ['adaptive'],
      setup: `
const list = [
  { value: 'one', adaptive: { lg: { width: 2 } } },
  { value: 'two' }
]
return { list }
      `,
      template: `
        <DesignComponent :list="list" :columns="2" cell-height="64" :adaptive="{ md: { columns: 4 }, lg: { columns: 6 } }">
          <template #item="{ item }">{{ item.value }}</template>
        </DesignComponent>
      `,
      play: `
const body = canvasElement.querySelector<HTMLElement>('.design-component__body')!

await expect(body.style.getPropertyValue('--design-component-sys-columns')).toBe('2')
await expect(body.style.getPropertyValue('--design-component-sys-columns-md')).toBe('4')
await expect(body.style.getPropertyValue('--design-component-sys-columns-lg')).toBe('6')
      `
    },
    {
      id: 'WidgetGridEditing',
      name: {
        en: 'Editing',
        ru: 'Редактирование'
      },
      propsName: ['editable', 'dragHandle'],
      setup: `
const list = ref<WidgetGridItem[]>([
  { value: 'chart', label: 'Chart', x: 0, y: 0, width: 2, maxWidth: 3 },
  { value: 'pinned', label: 'Pinned', x: 3, y: 0, static: true }
])
return { list }
      `,
      template: `
        <DesignComponent v-model:list="list" editable mode="free" :columns="4" cell-height="64">
          <template #item="{ item }">{{ item.label }} {{ item.width ?? 1 }}x{{ item.height ?? 1 }}</template>
        </DesignComponent>
      `,
      play: `
const canvas = within(canvasElement)
const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
const pinned = canvasElement.querySelector<HTMLElement>('[data-value="pinned"]')!

await expect(chart).toHaveAttribute('tabindex', '0')
await expect(pinned).not.toHaveAttribute('tabindex')
await expect(chart.querySelector('[data-handle="resize"]')).toBeInTheDocument()
await expect(pinned.querySelector('[data-handle="resize"]')).toBeNull()

await fireEvent.keyDown(chart, { key: 'ArrowRight', shiftKey: true })
await waitFor(() => expect(canvas.getByText('Chart 3x1')).toBeInTheDocument())
      `
    },
    {
      id: 'WidgetGridCollision',
      name: {
        en: 'Overlapping',
        ru: 'Наложение'
      },
      propsName: ['collision'],
      setup: `
const toList = (): WidgetGridItem[] => [
  { value: 'first', x: 0, y: 0, width: 2 },
  { value: 'second', x: 2, y: 0, width: 2 }
]
const push = ref(toList())
const prevent = ref(toList())
const read = (list: WidgetGridItem[]) => list.map(item => item.value + ' ' + item.x + ':' + item.y).join(', ')
return { push, prevent, read }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="push-places">{{ read(push) }}</div>
          <DesignComponent data-testid="push" v-model:list="push" editable mode="free" collision="push" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
          <div class="wiki-storybook-card" data-testid="prevent-places">{{ read(prevent) }}</div>
          <DesignComponent data-testid="prevent" v-model:list="prevent" editable mode="free" collision="prevent" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const press = async (grid: string) => fireEvent.keyDown(
  canvasElement.querySelector('[data-testid="' + grid + '"] [data-value="first"]')!,
  { key: 'ArrowRight' }
)

await press('push')
await waitFor(() => expect(canvas.getByTestId('push-places')).toHaveTextContent('first 1:0, second 2:1'))
await press('prevent')
await expect(canvas.getByTestId('prevent-places')).toHaveTextContent('first 0:0, second 2:0')
      `
    },
    {
      id: 'WidgetGridEventChange',
      name: {
        en: 'Change event',
        ru: 'Событие изменения'
      },
      setup: `
const list = ref<WidgetGridItem[]>([{ value: 'sales' }, { value: 'orders' }])
const message = ref('No event')
const onChange = (data: WidgetGridChange) => {
  message.value = data.type + ' ' + data.value
}
return { list, message, onChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent v-model:list="list" editable :columns="4" cell-height="64" @change="onChange">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
await waitFor(() => expect(canvas.getByText('move sales')).toBeInTheDocument())
      `
    },
    {
      id: 'WidgetGridMethods',
      name: {
        en: 'Methods',
        ru: 'Методы'
      },
      setup: `
const grid = ref<WidgetGridExpose>()
const list = ref<WidgetGridItem[]>([{ value: 'sales', x: 0, y: 0 }])
return { grid, list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="grid?.move('sales', 2, 0)">Move</button>
            <button type="button" class="wiki-storybook-button" @click="grid?.resize('sales', 2, 2)">Resize</button>
          </div>
          <div class="wiki-storybook-card">{{ list[0].x }}:{{ list[0].y }} {{ list[0].width ?? 1 }}x{{ list[0].height ?? 1 }}</div>
          <DesignComponent ref="grid" v-model:list="list" mode="free" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Move' }))
await waitFor(() => expect(canvas.getByText('2:0 1x1')).toBeInTheDocument())
await userEvent.click(canvas.getByRole('button', { name: 'Resize' }))
await waitFor(() => expect(canvas.getByText('2:0 2x2')).toBeInTheDocument())
      `
    },
    {
      id: 'WidgetGridSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      components: ['Widget'],
      template: `
        <DesignComponent :columns="4" cell-height="64">
          <DesignWidget value="static" :width="2">Static widget</DesignWidget>
        </DesignComponent>
      `,
      play: `
await expect(canvasElement.querySelector('[data-value="static"]')).toHaveTextContent('Static widget')
      `
    },
    {
      id: 'WidgetGridTestTexts',
      name: {
        en: 'Test: Keyboard hint, handle label and widget attributes',
        ru: 'Тест: Подсказка клавиатуры, подпись маркера и атрибуты виджетов'
      },
      propsName: ['textWidgetHint', 'textWidgetResize', 'widgetAttrs'],
      setup: `
const list = [{ value: 'sales' }]
return { list }
      `,
      template: `
        <DesignComponent
          :list="list"
          editable
          text-widget-hint="Arrows move the widget"
          text-widget-resize="Change size"
          :widget-attrs="{ 'data-testid': 'shared' }"
          cell-height="64"
        />
      `,
      play: `
const canvas = within(canvasElement)
const widget = canvas.getByTestId('shared')

await expect(canvas.getByText('Arrows move the widget')).toHaveAttribute('id', widget.getAttribute('aria-describedby'))
await expect(widget.querySelector('[data-handle="resize"]')).toHaveAttribute('aria-label', 'Change size')
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.WidgetGrid}/>
<Controls />

<StorybookDescriptions componentName={'WidgetGrid'} type={'widgetGrid'}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'vModel'}/>
<Canvas of={Component.WidgetGridVModel}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'mode'}/>
<Canvas of={Component.WidgetGridModes}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'size'}/>
<Canvas of={Component.WidgetGridSize}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'adaptive'}/>
<Canvas of={Component.WidgetGridAdaptive}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'editing'}/>
<Canvas of={Component.WidgetGridEditing}/>

<StorybookDescriptions componentName={'WidgetGrid'} type={'collision'}/>
<Canvas of={Component.WidgetGridCollision}/>
    `,
    events: `
<StorybookDescriptions componentName={'WidgetGrid'} type={'event.change'}/>
<Canvas of={Component.WidgetGridEventChange}/>
    `,
    expose: `
<StorybookDescriptions componentName={'WidgetGrid'} type={'expose'}/>
<Canvas of={Component.WidgetGridMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'WidgetGrid'} type={'slots'}/>
<Canvas of={Component.WidgetGridSlots}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :list="[{ value: 'one', width: 6 }, { value: 'two', width: 6 }]" cell-height="64">
    <template #item="{ item }">{{ item.value }}</template>
  </DesignComponent>
</div>
    `,
    description: 'Dashboard grid of widgets: list with x, y, width, height, modes auto, dense, free, rows, compact, editable moving and resizing.'
  }
}
