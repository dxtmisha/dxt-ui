import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CartItem from './D1CartItem.vue'
import { CartItemWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { image1, image2 } from '@dxtmisha/wiki/media'
import type { QuantityEventData } from '@dxtmisha/constructor/Quantity'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CartItem',
  component: D1CartItem,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CartItemWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CartItemWikiStorybook.getWiki(),
  args: CartItemWikiStorybook.getValues()
} satisfies Meta<typeof D1CartItem>

export default meta

type Story = StoryObj<typeof meta>

export const CartItem: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CartItem },
    setup: () => ({ args }),
    template: `
      <D1CartItem
      v-bind="args"
      label="Organic Milk 3.2%"
      meta="1 L"
      :price="120"
      :price-old="150"
      currency="USD"
      :quantity="2"
      language="en-US"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-cartItem')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveTextContent('Organic Milk 3.2%')
    await expect(root).toHaveTextContent('1 L')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CartItemSelectable: Story = {
  name: 'Выбор, избранное и количество',
  render: () => ({
    components: { D1CartItem },
    setup() {
      const quantity = ref(2)
      const selected = ref(true)
      const favorite = ref(false)
      const removedCount = ref(0)
      const onRemove = () => {
        removedCount.value++
      }
      return { image1, quantity, selected, favorite, removedCount, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Organic Milk 3.2%"
            meta="1 L"
            description="Farm fresh"
            :image="image1"
            :price="120"
            :price-old="150"
            currency="USD"
            language="en-US"
            selectable
            favorite-show
            data-testid="cart-selectable"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-selectable-output">
            qty={{ quantity }}, selected={{ selected }}, favorite={{ favorite }}, removed={{ removedCount }}
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('cart-selectable')
    const output = canvas.getByTestId('cart-selectable-output')

    const favoriteButton = container.querySelector('.d1-cartItem__favorite') as HTMLButtonElement
    await expect(favoriteButton).not.toBeNull()
    await userEvent.click(favoriteButton)
    await waitFor(() => {
      expect(output).toHaveTextContent('favorite=true')
    })

    const removeButton = container.querySelector('.d1-cartItem__remove') as HTMLButtonElement
    await expect(removeButton).not.toBeNull()
    await userEvent.click(removeButton)
    await waitFor(() => {
      expect(output).toHaveTextContent('removed=1')
    })
  }
}
export const CartItemStates: Story = {
  name: 'Состояния unavailable, readonly и compact',
  render: () => ({
    components: { D1CartItem },
    setup() {
      return { image1, image2 }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            label="Sourdough Bread"
            meta="450 g"
            :image="image1"
            :price="95"
            currency="USD"
            :quantity="2"
            unit="pcs"
            readonly
            language="en-US"
            data-testid="cart-readonly"
          />
          <D1CartItem
            label="Seasonal Strawberries"
            meta="500 g"
            :image="image2"
            :price="240"
            currency="USD"
            :quantity="1"
            selectable
            unavailable
            language="en-US"
            data-testid="cart-unavailable"
          />
          <D1CartItem
            label="Compact Checkout Row"
            meta="250 g"
            :image="image1"
            :price="80"
            currency="USD"
            :quantity="1"
            unit="pcs"
            compact
            readonly
            language="en-US"
            data-testid="cart-compact"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const readonlyRow = canvas.getByTestId('cart-readonly')
    const unavailableRow = canvas.getByTestId('cart-unavailable')
    const compactRow = canvas.getByTestId('cart-compact')

    await expect(readonlyRow).toHaveClass('d1-cartItem--readonly')
    await expect(readonlyRow.querySelector('.d1-cartItem__quantityStatic')).toHaveTextContent('× 2 pcs')
    await expect(readonlyRow.querySelector('.d1-cartItem__remove')).toBeNull()

    await expect(unavailableRow).toHaveClass('d1-cartItem--unavailable')
    await expect(unavailableRow.querySelector('.d1-cartItem__status')).toHaveTextContent('Unavailable')

    await expect(compactRow).toHaveClass('d1-cartItem--compact')
  }
}
export const CartItemSlots: Story = {
  name: 'Пользовательские слоты',
  render: () => ({
    components: { D1CartItem },
    setup() {
      return { image1 }
    },
    template: `
        
        <D1CartItem
          label="Artisan Cheese"
          meta="300 g"
          :image="image1"
          :price="320"
          currency="USD"
          :quantity="1"
          language="en-US"
          data-testid="cart-slots"
        >
          <template #status>Chilled</template>
          <template #body>
            <div data-testid="cart-body-note">Pack separately with ice gel</div>
          </template>
        </D1CartItem>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('cart-slots').querySelector('.d1-cartItem__status')).toHaveTextContent('Chilled')
    await expect(canvas.getByTestId('cart-body-note')).toHaveTextContent('Pack separately with ice gel')
  }
}
export const CartItemEvents: Story = {
  name: 'События',
  render: () => ({
    components: { D1CartItem },
    setup() {
      const quantity = ref(1)
      const selected = ref(false)
      const favorite = ref(false)
      const lastEvent = ref('none')
      const onSelect = (value: boolean) => {
        lastEvent.value = 'select:' + value
      }
      const onFavorite = (value: boolean) => {
        lastEvent.value = 'favorite:' + value
      }
      const onQuantityChange = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'quantityChange:' + value + ':' + data.source
      }
      const onRemove = () => {
        lastEvent.value = 'remove'
      }
      return { quantity, selected, favorite, lastEvent, onSelect, onFavorite, onQuantityChange, onRemove }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Gala Apples"
            meta="1 kg"
            :price="180"
            currency="USD"
            selectable
            favorite-show
            language="en-US"
            data-testid="cart-events"
            @select="onSelect"
            @favorite="onFavorite"
            @quantity-change="onQuantityChange"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-events-output">{{ lastEvent }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('cart-events')
    const output = canvas.getByTestId('cart-events-output')

    await userEvent.click(container.querySelector('.d1-cartItem__favorite') as HTMLButtonElement)
    await waitFor(() => {
      expect(output).toHaveTextContent('favorite:true')
    })

    await userEvent.click(container.querySelector('.d1-cartItem__remove') as HTMLButtonElement)
    await waitFor(() => {
      expect(output).toHaveTextContent('remove')
    })
  }
}
export const CartItemTestSkeleton: Story = {
  name: 'Тест: состояние скелетона и disabled',
  render: () => ({
    components: { D1CartItem, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="cart-skeleton">
              <D1CartItem label="Loading product" meta="500 g" :price="150" :quantity="1" is-skeleton language="en-US"/>
            </div>
          </D1Skeleton>
          <D1CartItem label="Disabled product" :price="150" :quantity="1" disabled language="en-US" data-testid="cart-disabled"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('cart-skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('cart-disabled')).toHaveClass('d1-cartItem--disabled')
  }
}
// :story-items [!] System label / Системная метка
