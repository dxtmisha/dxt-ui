import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Descriptions component properties
 *
 * Описания свойств компонента Descriptions
 */
export const wikiDescriptionsDescriptions: StorybookComponentsDescriptionItem = {
  name: 'Descriptions',
  description: {
    en: 'Semantic definition list for product specifications, order summaries, and shipping details with multi-column grid and copy-to-clipboard support',
    ru: 'Семантический список характеристик «ключ — значение» для карточек товара, итогов заказа и данных доставки с сеткой и копированием'
  },
  possibilities: {
    en: [
      'renders accessible <dl>, <dt>, and <dd> markup',
      'supports horizontal and vertical layouts, multi-column grid (1–6), and per-item span',
      'provides bordered, dotted leader, striped, and compact display modes',
      'built-in copyable values with clipboard write feedback and copy event',
      'slots for header extra, item, itemLabel, and itemValue customization'
    ],
    ru: [
      'отрисовывает семантическую разметку <dl>, <dt> и <dd>',
      'поддерживает горизонтальный и вертикальный режимы, сетку (1–6 колонок) и span',
      'включает режимы bordered, dotted, striped и compact',
      'встроенное копирование значений с визуальным подтверждением и событием copy',
      'слоты extra, item, itemLabel и itemValue для гибкой настройки'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      :items="[
        { label: 'SKU', value: 'APL-4092', copyable: true },
        { label: 'Weight', value: '1.2 kg' },
        { label: 'Origin', value: 'Vietnam' }
      ]"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root?.querySelector('dl')).toBeInTheDocument()
await expect(root?.querySelectorAll('dt').length).toBe(3)
await expect(root?.querySelectorAll('dd').length).toBe(3)
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { DescriptionsItem } from \'@dxtmisha/constructor/Descriptions\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'DescriptionsLayout',
      name: {
        en: 'Layouts, columns, and colons',
        ru: 'Раскладка, колонки и двоеточия'
      },
      propsName: ['layout', 'columns', 'colon'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="layout-horizontal">
            <DesignComponent
              label="Horizontal (2 columns, colon)"
              :columns="2"
              colon
              :items="[
                { label: 'SKU', value: 'GRN-102' },
                { label: 'Weight', value: '500 g' },
                { label: 'Origin', value: 'Dalat highlands, Vietnam', span: 2 }
              ]"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="layout-vertical">
            <DesignComponent
              label="Vertical (2 columns)"
              layout="vertical"
              :columns="2"
              :items="[
                { label: 'Recipient', value: 'Alex Morgan' },
                { label: 'Delivery window', value: 'Tomorrow, 10:00–14:00' }
              ]"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const horizontalRoot = canvas.getByTestId('layout-horizontal').querySelector('.design-component')
const verticalRoot = canvas.getByTestId('layout-vertical').querySelector('.design-component')

await expect(horizontalRoot).toHaveClass('design-component--layout--horizontal')
await expect(horizontalRoot?.querySelector('dt')).toHaveTextContent('SKU:')
await expect(verticalRoot).toHaveClass('design-component--layout--vertical')
      `
    },
    {
      id: 'DescriptionsStyles',
      name: {
        en: 'Visual modifiers (bordered, dotted, striped, compact)',
        ru: 'Модификаторы оформления (bordered, dotted, striped, compact)'
      },
      propsName: ['bordered', 'dotted', 'striped', 'compact'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div data-testid="style-dotted">
            <DesignComponent
              dotted
              :items="[
                { label: 'Subtotal', value: '$42.50' },
                { label: 'Delivery', value: '$4.90' },
                { label: 'Total', value: '$47.40' }
              ]"
            />
          </div>
          <div data-testid="style-bordered">
            <DesignComponent
              bordered
              striped
              compact
              :items="[
                { label: 'Calories', value: '52 kcal' },
                { label: 'Carbs', value: '14 g' },
                { label: 'Fiber', value: '2.4 g' }
              ]"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dottedRoot = canvas.getByTestId('style-dotted').querySelector('.design-component')
const borderedRoot = canvas.getByTestId('style-bordered').querySelector('.design-component')

await expect(dottedRoot).toHaveClass('design-component--dotted')
await expect(dottedRoot?.querySelectorAll('.design-component__leader').length).toBe(3)
await expect(borderedRoot).toHaveClass('design-component--bordered')
await expect(borderedRoot).toHaveClass('design-component--striped')
await expect(borderedRoot).toHaveClass('design-component--compact')
      `
    },
    {
      id: 'DescriptionsCopyable',
      name: {
        en: 'Copyable values and copy event',
        ru: 'Копируемые значения и событие copy'
      },
      setup: `
      const lastCopied = ref('none')
      const onCopy = (value: string, item: DescriptionsItem) => {
        lastCopied.value = item.label + ': ' + value
      }
      return { lastCopied, onCopy }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="copyable-list"
            :items="[
              { label: 'Order ID', value: 'ORD-2026-0042', copyable: true },
              { label: 'Tracking code', value: 'TRK-998811', copyable: true }
            ]"
            @copy="onCopy"
          />
          <div class="wiki-storybook-card" data-testid="copy-output">{{ lastCopied }}</div>
        </div>
      `,
      play: `
const copyButton = canvasElement.querySelector('.design-component__copy') as HTMLButtonElement | null
await expect(copyButton).not.toBeNull()
await expect(copyButton).toHaveAttribute('type', 'button')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'DescriptionsTestStates',
      name: {
        en: 'Test: Hidden items, ariaLabel, and slots',
        ru: 'Тест: скрытые записи, ariaLabel и слоты'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            aria-label="Product metadata"
            data-testid="state-list"
            :items="[
              { key: 'a', label: 'Visible', value: 'Yes' },
              { key: 'b', label: 'Hidden', value: 'No', hide: true }
            ]"
          >
            <template #extra>
              <span data-testid="slot-extra">Extra action</span>
            </template>
            <template #itemLabel="{ item }">
              <strong>{{ item.label }}</strong>
            </template>
            <template #itemValue="{ item }">
              <em>{{ item.value }}</em>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('state-list')
await expect(root).toHaveAttribute('aria-label', 'Product metadata')
await expect(root.querySelectorAll('dt').length).toBe(1)
await expect(canvas.getByTestId('slot-extra')).toHaveTextContent('Extra action')
await expect(root.querySelector('strong')).toHaveTextContent('Visible')
await expect(root.querySelector('em')).toHaveTextContent('Yes')
      `
    },
    {
      id: 'DescriptionsTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton">
              <DesignComponent is-skeleton :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
            </div>
          </DesignSkeleton>
          <div data-testid="ready">
            <DesignComponent :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Descriptions'} type={'descriptions'}/>

<StorybookDescriptions componentName={'Descriptions'} type={'layout'}/>
<Canvas of={Component.DescriptionsLayout}/>

<StorybookDescriptions componentName={'Descriptions'} type={'styles'}/>
<Canvas of={Component.DescriptionsStyles}/>

<StorybookDescriptions componentName={'Descriptions'} type={'copyable'}/>
<Canvas of={Component.DescriptionsCopyable}/>
    `,
    events: `
<StorybookDescriptions componentName={'Descriptions'} type={'event.copy'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Descriptions'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :items="[{ label: 'SKU', value: 'APL-4092', copyable: true }, { label: 'Weight', value: '1.2 kg' }]" />
</div>
    `,
    description: 'Semantic key-value definition list supporting multi-column grids, column spanning, bordered/dotted/striped/compact styles, and clipboard copy actions.'
  }
}
