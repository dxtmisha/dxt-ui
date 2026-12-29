import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Price from './D1Price.vue'
import { PriceWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { expect, within } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Price',
  component: D1Price,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: PriceWikiStorybook.getDescription()
      }
    }
  },
  argTypes: PriceWikiStorybook.getWiki(),
  args: PriceWikiStorybook.getValues()
} satisfies Meta<typeof D1Price>

export default meta

type Story = StoryObj<typeof meta>

export const Price: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Price },
    setup: () => ({ args }),
    template: `
      <D1Price v-bind="args" :value="750" :value-old="1000" currency="USD" language="en-US"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-price__value')).toHaveTextContent('$750.00')
    await expect(canvasElement.querySelector('.d1-price__discount')).toHaveTextContent('-25%')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const PriceSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Price },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" :value-old="1000" currency="USD" language="en-US">
    <template #discount="{ discount }">save {{ discount }}%</template>
  </D1Price>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-price__discount')).toHaveTextContent('save 25%')
  }
}
export const PriceTestCases: Story = {
  name: 'Тест: граничных значений цены',
  render: () => ({
    components: { D1Price },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" language="en-US" data-testid="plain"/>
  <D1Price :value="750" :value-old="500" language="en-US" data-testid="raised"/>
  <D1Price :value="750" :value-old="750" language="en-US" data-testid="equal"/>
  <D1Price :value="0" :value-old="100" currency="USD" language="en-US" data-testid="free"/>
  <D1Price :value="750" :value-old="1000" discount-hide language="en-US" data-testid="hidden"/>
  <D1Price :value="10" prefix="from" suffix="/ month" vertical language="en-US" data-testid="texts"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.d1-price__' + name)
    await expect(part('plain', 'old')).toBeNull()
    await expect(part('raised', 'old')).toBeNull()
    await expect(part('raised', 'discount')).toBeNull()
    await expect(part('equal', 'old')).toBeNull()
    await expect(part('free', 'discount')).toHaveTextContent('-100%')
    await expect(part('hidden', 'discount')).toBeNull()
    await expect(part('texts', 'prefix')).toHaveTextContent('from')
    await expect(part('texts', 'suffix')).toHaveTextContent('/ month')
  }
}
export const PriceTestSkeleton: Story = {
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Price, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US"/></div>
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
