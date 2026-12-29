import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Descriptions from './D1Descriptions.vue'
import { DescriptionsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { DescriptionsItem } from '@dxtmisha/constructor/Descriptions'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Descriptions',
  component: D1Descriptions,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: DescriptionsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: DescriptionsWikiStorybook.getWiki(),
  args: DescriptionsWikiStorybook.getValues()
} satisfies Meta<typeof D1Descriptions>

export default meta

type Story = StoryObj<typeof meta>

export const Descriptions: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Descriptions },
    setup: () => ({ args }),
    template: `
      <D1Descriptions
      v-bind="args"
      :items="[
        { label: 'SKU', value: 'APL-4092', copyable: true },
        { label: 'Weight', value: '1.2 kg' },
        { label: 'Origin', value: 'Vietnam' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-descriptions')
    await expect(root).toBeInTheDocument()
    await expect(root?.querySelector('dl')).toBeInTheDocument()
    await expect(root?.querySelectorAll('dt').length).toBe(3)
    await expect(root?.querySelectorAll('dd').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const DescriptionsLayout: Story = {
  name: 'Раскладка, колонки и двоеточия',
  render: () => ({
    components: { D1Descriptions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="layout-horizontal">
            <D1Descriptions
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
            <D1Descriptions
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const horizontalRoot = canvas.getByTestId('layout-horizontal').querySelector('.d1-descriptions')
    const verticalRoot = canvas.getByTestId('layout-vertical').querySelector('.d1-descriptions')

    await expect(horizontalRoot).toHaveClass('d1-descriptions--layout--horizontal')
    await expect(horizontalRoot?.querySelector('dt')).toHaveTextContent('SKU:')
    await expect(verticalRoot).toHaveClass('d1-descriptions--layout--vertical')
  }
}
export const DescriptionsStyles: Story = {
  name: 'Модификаторы оформления (bordered, dotted, striped, compact)',
  render: () => ({
    components: { D1Descriptions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="style-dotted">
            <D1Descriptions
              dotted
              :items="[
                { label: 'Subtotal', value: '$42.50' },
                { label: 'Delivery', value: '$4.90' },
                { label: 'Total', value: '$47.40' }
              ]"
            />
          </div>
          <div data-testid="style-bordered">
            <D1Descriptions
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dottedRoot = canvas.getByTestId('style-dotted').querySelector('.d1-descriptions')
    const borderedRoot = canvas.getByTestId('style-bordered').querySelector('.d1-descriptions')

    await expect(dottedRoot).toHaveClass('d1-descriptions--dotted')
    await expect(dottedRoot?.querySelectorAll('.d1-descriptions__leader').length).toBe(3)
    await expect(borderedRoot).toHaveClass('d1-descriptions--bordered')
    await expect(borderedRoot).toHaveClass('d1-descriptions--striped')
    await expect(borderedRoot).toHaveClass('d1-descriptions--compact')
  }
}
export const DescriptionsCopyable: Story = {
  name: 'Копируемые значения и событие copy',
  render: () => ({
    components: { D1Descriptions },
    setup() {
      const lastCopied = ref('none')
      const onCopy = (value: string, item: DescriptionsItem) => {
        lastCopied.value = item.label + ': ' + value
      }
      return { lastCopied, onCopy }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
            data-testid="copyable-list"
            :items="[
              { label: 'Order ID', value: 'ORD-2026-0042', copyable: true },
              { label: 'Tracking code', value: 'TRK-998811', copyable: true }
            ]"
            @copy="onCopy"
          />
          <div class="wiki-storybook-card" data-testid="copy-output">{{ lastCopied }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const copyButton = canvasElement.querySelector('.d1-descriptions__copy') as HTMLButtonElement | null
    await expect(copyButton).not.toBeNull()
    await expect(copyButton).toHaveAttribute('type', 'button')
  }
}
export const DescriptionsTestStates: Story = {
  name: 'Тест: скрытые записи, ariaLabel и слоты',
  render: () => ({
    components: { D1Descriptions },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Descriptions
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
          </D1Descriptions>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('state-list')
    await expect(root).toHaveAttribute('aria-label', 'Product metadata')
    await expect(root.querySelectorAll('dt').length).toBe(1)
    await expect(canvas.getByTestId('slot-extra')).toHaveTextContent('Extra action')
    await expect(root.querySelector('strong')).toHaveTextContent('Visible')
    await expect(root.querySelector('em')).toHaveTextContent('Yes')
  }
}
export const DescriptionsTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Descriptions, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Descriptions is-skeleton :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Descriptions :items="[{ label: 'SKU', value: 'APL-4092' }]"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
