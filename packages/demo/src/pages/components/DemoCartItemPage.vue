<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { CartItemExpose } from '@dxtmisha/constructor/CartItem'
import type { QuantityEventData } from '@dxtmisha/constructor/Quantity'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const sampleImageMilk = 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=160&h=160&fit=crop'
const sampleImageApples = 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=160&h=160&fit=crop'
const sampleImageBread = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=160&h=160&fit=crop'
const sampleImageBerries = 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=160&h=160&fit=crop'

// 1. Interactive grocery cart list
const cartList = reactive([
  {
    id: 'milk',
    label: 'Organic Milk 3.2%',
    meta: '1 L',
    description: 'Farm fresh',
    image: sampleImageMilk,
    price: 120,
    priceOld: 145,
    quantity: 2,
    selected: true,
    favorite: false,
    unavailable: false
  },
  {
    id: 'apples',
    label: 'Gala Apples (weighted)',
    meta: 'Step 0.5 kg',
    description: 'Sweet & crisp',
    image: sampleImageApples,
    price: 180,
    priceOld: undefined,
    quantity: 1,
    selected: true,
    favorite: true,
    unavailable: false,
    step: 0.5,
    min: 0.5
  },
  {
    id: 'berries',
    label: 'Seasonal Strawberries',
    meta: '500 g',
    description: 'Out of season',
    image: sampleImageBerries,
    price: 320,
    priceOld: undefined,
    quantity: 1,
    selected: false,
    favorite: false,
    unavailable: true
  }
])

const eventLog = ref<string[]>([])

const logEvent = (entry: string) => {
  eventLog.value = [entry, ...eventLog.value].slice(0, 8)
}

const removeFromCart = (id: string) => {
  const index = cartList.findIndex(item => item.id === id)
  if (index >= 0) {
    cartList.splice(index, 1)
    logEvent(`remove: ${id}`)
  }
}

const restoreCart = () => {
  cartList.splice(0, cartList.length, {
    id: 'milk',
    label: 'Organic Milk 3.2%',
    meta: '1 L',
    description: 'Farm fresh',
    image: sampleImageMilk,
    price: 120,
    priceOld: 145,
    quantity: 2,
    selected: true,
    favorite: false,
    unavailable: false
  }, {
    id: 'apples',
    label: 'Gala Apples (weighted)',
    meta: 'Step 0.5 kg',
    description: 'Sweet & crisp',
    image: sampleImageApples,
    price: 180,
    priceOld: undefined,
    quantity: 1,
    selected: true,
    favorite: true,
    unavailable: false,
    step: 0.5,
    min: 0.5
  }, {
    id: 'berries',
    label: 'Seasonal Strawberries',
    meta: '500 g',
    description: 'Out of season',
    image: sampleImageBerries,
    price: 320,
    priceOld: undefined,
    quantity: 1,
    selected: false,
    favorite: false,
    unavailable: true
  })
  logEvent('restored cart')
}

const selectedSummary = computed(() => {
  const active = cartList.filter(item => item.selected && !item.unavailable)
  const total = active.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return `selected=${active.length}, total=${Math.round(total)} USD`
})

const onQuantityChange = (id: string, value: number, data: QuantityEventData) => {
  logEvent(`quantityChange(${id}): ${data.previous} -> ${value} (${data.source})`)
}

// 2. Exposed API
const exposedRef = ref<CartItemExpose>()
const exposedSelected = ref(false)
const exposedFavorite = ref(false)
const exposedQuantity = ref(1)
const exposedLog = ref('ready')

const runExpose = (action: 'focusQuantity' | 'toggleSelected' | 'toggleFavorite' | 'remove') => {
  switch (action) {
    case 'focusQuantity':
      exposedRef.value?.focusQuantity()
      exposedLog.value = 'focusQuantity() called'
      break
    case 'toggleSelected':
      exposedRef.value?.toggleSelected()
      exposedLog.value = `toggleSelected() -> ${exposedSelected.value}`
      break
    case 'toggleFavorite':
      exposedRef.value?.toggleFavorite()
      exposedLog.value = `toggleFavorite() -> ${exposedFavorite.value}`
      break
    case 'remove':
      exposedRef.value?.remove()
      exposedLog.value = 'remove() emitted'
      break
  }
}

// 3. Cell #leading custom showcase
const cellLeadingSelected = ref(true)
</script>

<template>
  <D1Page label="CartItem">
    <D1Section description="Compact cart, checkout, and order-history line item built on top of Cell with its #leading slot for selection checkbox and thumbnail, combined with Price, Quantity, favorite, and remove actions.">
      <!-- 1. Interactive Cart List -->
      <D1Group label="1. Interactive Grocery Cart List (v-model:selected, v-model:quantity, v-model:favorite, remove)">
        <DemoFlex>
          <DemoValue label="Selected summary" :value="selectedSummary" data-testid="demo-cart-summary"/>
          <D1Button label="Restore cart" size="sm" outline @click="restoreCart"/>
        </DemoFlex>
        <DemoBox data-testid="demo-cart-list">
          <D1CartItem
            v-for="item in cartList"
            :key="item.id"
            v-model:quantity="item.quantity"
            v-model:selected="item.selected"
            v-model:favorite="item.favorite"
            :label="item.label"
            :meta="item.meta"
            :description="item.description"
            :image="item.image"
            :price="item.price * item.quantity"
            :price-old="item.priceOld ? item.priceOld * item.quantity : undefined"
            currency="USD"
            language="en-US"
            :quantity-attrs="item.step ? { step: item.step, min: item.min, editable: true } : { editable: true }"
            :unavailable="item.unavailable"
            selectable
            favorite-show
            href="#product"
            @quantity-change="(value, data) => onQuantityChange(item.id, value, data)"
            @select="value => logEvent(`select(${item.id}): ${value}`)"
            @favorite="value => logEvent(`favorite(${item.id}): ${value}`)"
            @remove="removeFromCart(item.id)"
          />
        </DemoBox>
        <DemoValue label="Event log" :value="eventLog.length ? eventLog.join(' | ') : 'No events yet'"/>
      </D1Group>

      <!-- 2. Checkout (Compact) & Order History (Readonly) -->
      <D1Group label="2. Order History (readonly) & Checkout Summary (compact)">
        <DemoBox data-testid="demo-cart-readonly">
          <D1CartItem
            label="Sourdough Bread"
            meta="450 g"
            :image="sampleImageBread"
            :price="190"
            currency="USD"
            :quantity="2"
            unit="pcs"
            readonly
            language="en-US"
          />
          <D1CartItem
            label="Organic Milk 3.2%"
            meta="1 L"
            :image="sampleImageMilk"
            :price="120"
            currency="USD"
            :quantity="1"
            unit="pcs"
            readonly
            compact
            language="en-US"
          />
        </DemoBox>
      </D1Group>

      <!-- 3. Unavailable, Disabled & Skeleton -->
      <D1Group label="3. Unavailable, Disabled & Skeleton States">
        <DemoBox data-testid="demo-cart-states">
          <D1CartItem
            label="Seasonal Strawberries"
            meta="500 g"
            :image="sampleImageBerries"
            :price="320"
            currency="USD"
            :quantity="1"
            selectable
            unavailable
            language="en-US"
          />
          <D1CartItem
            label="Disabled Row"
            meta="250 g"
            :image="sampleImageApples"
            :price="90"
            currency="USD"
            :quantity="1"
            selectable
            favorite-show
            disabled
            language="en-US"
          />
          <D1Skeleton active>
            <D1CartItem
              label="Loading product title"
              meta="500 g"
              :image="sampleImageMilk"
              :price="150"
              currency="USD"
              :quantity="1"
              is-skeleton
              language="en-US"
            />
          </D1Skeleton>
        </DemoBox>
      </D1Group>

      <!-- 4. Custom Slots & Direct Cell #leading usage -->
      <D1Group label="4. Custom Slots & Standalone Cell #leading">
        <DemoBox data-testid="demo-cart-slots">
          <D1CartItem
            label="Artisan Cheese"
            meta="300 g"
            :image="sampleImageBread"
            :price="320"
            currency="USD"
            :quantity="1"
            language="en-US"
          >
            <template #status>Chilled delivery</template>
            <template #body>
              <div style="font-size: 12px; opacity: 0.75">Note: pack separately with cooling pack</div>
            </template>
          </D1CartItem>
        </DemoBox>
        <DemoBox data-testid="demo-cell-leading-direct">
          <D1Cell
            label="Direct D1Cell with #leading slot"
            description="Custom checkbox + badge styled freely inside Cell #leading"
            caption="New slot"
            icon-top
          >
            <template #leading>
              <D1Checkbox v-model="cellLeadingSelected" :block="false"/>
              <D1Badge label="NEW" palette="emerald"/>
            </template>
          </D1Cell>
        </DemoBox>
      </D1Group>

      <!-- 5. Exposed API -->
      <D1Group label="5. Exposed API (focusQuantity, toggleSelected, toggleFavorite, remove)">
        <DemoFlex>
          <D1Button label="focusQuantity()" size="sm" outline @click="runExpose('focusQuantity')"/>
          <D1Button label="toggleSelected()" size="sm" outline @click="runExpose('toggleSelected')"/>
          <D1Button label="toggleFavorite()" size="sm" outline @click="runExpose('toggleFavorite')"/>
          <D1Button label="remove()" size="sm" outline @click="runExpose('remove')"/>
        </DemoFlex>
        <DemoBox data-testid="demo-cart-exposed">
          <D1CartItem
            ref="exposedRef"
            v-model:quantity="exposedQuantity"
            v-model:selected="exposedSelected"
            v-model:favorite="exposedFavorite"
            label="Gala Apples"
            meta="1 kg"
            :image="sampleImageApples"
            :price="180"
            currency="USD"
            :quantity-attrs="{ editable: true }"
            selectable
            favorite-show
            language="en-US"
            @remove="exposedLog = 'remove event received'"
          />
        </DemoBox>
        <DemoValue label="Exposed log" :value="exposedLog"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
