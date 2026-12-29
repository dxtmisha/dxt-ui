import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CartItem component properties
 *
 * Описания свойств компонента CartItem
 */
export const wikiDescriptionsCartItem: StorybookComponentsDescriptionItem = {
  name: 'CartItem',
  description: {
    en: 'Compact cart, checkout, and order-history line item built on Cell with leading checkbox and thumbnail, product metadata, Price, Quantity, and favorite/remove actions',
    ru: 'Компактная строка позиции в корзине, чекауте и истории заказов на базе Cell с чекбоксом и мини-фото слева, метой, Price, Quantity и действиями избранного и удаления'
  },
  possibilities: {
    en: [
      'built on Cell using its #leading slot for optional selection checkbox and product thumbnail',
      'displays product title (optionally linked), weight/variant meta, description, and status badge',
      'integrates Price (with old price and discount) and Quantity stepper with two-way v-model bindings',
      'supports favorite toggle, remove button, readonly order-history mode, unavailable state, and compact layout',
      'customizable slots for every region and skeleton loading support'
    ],
    ru: [
      'построен на базе Cell с использованием левого слота #leading для чекбокса выбора и мини-фото',
      'отображает название (опционально ссылкой), вес/вариант, описание и статус наличия',
      'встраивает Price (со старой ценой и скидкой) и счётчик Quantity с двусторонней привязкой v-model',
      'поддерживает избранное, удаление, режим readonly для истории заказов, unavailable и compact',
      'гибкие слоты для всех частей строки и режим скелетона'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      label="Organic Milk 3.2%"
      meta="1 L"
      :price="120"
      :price-old="150"
      currency="USD"
      :quantity="2"
      language="en-US"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(root).toHaveTextContent('Organic Milk 3.2%')
await expect(root).toHaveTextContent('1 L')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import { image1, image2 } from \'@dxtmisha/wiki/media\'',
    'import type { QuantityEventData } from \'@dxtmisha/constructor/Quantity\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'CartItemSelectable',
      name: {
        en: 'Selection, favorite & quantity',
        ru: 'Выбор, избранное и количество'
      },
      setup: `
      const quantity = ref(2)
      const selected = ref(true)
      const favorite = ref(false)
      const removedCount = ref(0)
      const onRemove = () => {
        removedCount.value++
      }
      return { image1, quantity, selected, favorite, removedCount, onRemove }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const container = canvas.getByTestId('cart-selectable')
const output = canvas.getByTestId('cart-selectable-output')

const favoriteButton = container.querySelector('.design-component__favorite') as HTMLButtonElement
await expect(favoriteButton).not.toBeNull()
await userEvent.click(favoriteButton)
await waitFor(() => {
  expect(output).toHaveTextContent('favorite=true')
})

const removeButton = container.querySelector('.design-component__remove') as HTMLButtonElement
await expect(removeButton).not.toBeNull()
await userEvent.click(removeButton)
await waitFor(() => {
  expect(output).toHaveTextContent('removed=1')
})
      `
    },
    {
      id: 'CartItemStates',
      name: {
        en: 'Unavailable, readonly & compact states',
        ru: 'Состояния unavailable, readonly и compact'
      },
      setup: `
      return { image1, image2 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
          <DesignComponent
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
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const readonlyRow = canvas.getByTestId('cart-readonly')
const unavailableRow = canvas.getByTestId('cart-unavailable')
const compactRow = canvas.getByTestId('cart-compact')

await expect(readonlyRow).toHaveClass('design-component--readonly')
await expect(readonlyRow.querySelector('.design-component__quantityStatic')).toHaveTextContent('× 2 pcs')
await expect(readonlyRow.querySelector('.design-component__remove')).toBeNull()

await expect(unavailableRow).toHaveClass('design-component--unavailable')
await expect(unavailableRow.querySelector('.design-component__status')).toHaveTextContent('Unavailable')

await expect(compactRow).toHaveClass('design-component--compact')
      `
    },
    {
      id: 'CartItemSlots',
      name: {
        en: 'Custom slots',
        ru: 'Пользовательские слоты'
      },
      setup: `
      return { image1 }
      `,
      template: `
        <DesignComponent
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
        </DesignComponent>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('cart-slots').querySelector('.design-component__status')).toHaveTextContent('Chilled')
await expect(canvas.getByTestId('cart-body-note')).toHaveTextContent('Pack separately with ice gel')
      `
    },
    {
      id: 'CartItemEvents',
      name: {
        en: 'Events',
        ru: 'События'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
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
      `,
      play: `
const canvas = within(canvasElement)
const container = canvas.getByTestId('cart-events')
const output = canvas.getByTestId('cart-events-output')

await userEvent.click(container.querySelector('.design-component__favorite') as HTMLButtonElement)
await waitFor(() => {
  expect(output).toHaveTextContent('favorite:true')
})

await userEvent.click(container.querySelector('.design-component__remove') as HTMLButtonElement)
await waitFor(() => {
  expect(output).toHaveTextContent('remove')
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES
    // =========================================================================
    {
      id: 'CartItemTestSkeleton',
      name: {
        en: 'Test: Skeleton & disabled states',
        ru: 'Тест: состояние скелетона и disabled'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="cart-skeleton">
              <DesignComponent label="Loading product" meta="500 g" :price="150" :quantity="1" is-skeleton language="en-US"/>
            </div>
          </DesignSkeleton>
          <DesignComponent label="Disabled product" :price="150" :quantity="1" disabled language="en-US" data-testid="cart-disabled"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('cart-skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('cart-disabled')).toHaveClass('design-component--disabled')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CartItem'} type={'cartItem'}/>

<StorybookDescriptions componentName={'CartItem'} type={'selectable'}/>
<Canvas of={Component.CartItemSelectable}/>

<StorybookDescriptions componentName={'CartItem'} type={'states'}/>
<Canvas of={Component.CartItemStates}/>

<StorybookDescriptions componentName={'CartItem'} type={'slots'}/>
<Canvas of={Component.CartItemSlots}/>
    `,
    events: `
<StorybookDescriptions componentName={'CartItem'} type={'event.quantityChange'}/>
<StorybookDescriptions componentName={'CartItem'} type={'event.select'}/>
<StorybookDescriptions componentName={'CartItem'} type={'event.favorite'}/>
<StorybookDescriptions componentName={'CartItem'} type={'event.remove'}/>
<Canvas of={Component.CartItemEvents}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Organic Milk" meta="1 L" :price="120" currency="USD" :quantity="1" />
</div>
    `,
    description: 'Compact cart, checkout, and order-history line item built on Cell using its #leading slot for selection checkbox and thumbnail, combined with Price, Quantity, and favorite/remove actions.'
  }
}
