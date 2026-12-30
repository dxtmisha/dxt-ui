<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { DescriptionsItem } from '@dxtmisha/constructor/Descriptions'
import type { StepsItem } from '@dxtmisha/constructor/Steps'
import type { SwatchItem, SwatchValue } from '@dxtmisha/constructor/Swatch'
import type { TimelineItem } from '@dxtmisha/constructor/Timeline'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

// 1. Catalog + Filter Drawer
const filterDrawerOpen = ref(false)
const cartDrawerOpen = ref(false)
const activeCategoryFilters = ref<string[]>(['Organic', 'Fresh harvest'])
const filterRoast = ref<SwatchValue>('medium')
const filterOrigin = ref<SwatchValue>(['vietnam'])

const roastSwatches: SwatchItem[] = [
  { value: 'light', label: 'Light Roast', color: '#c08457' },
  { value: 'medium', label: 'Medium Roast', color: '#854d27' },
  { value: 'dark', label: 'Dark Roast', color: '#3b2416' },
  { value: 'decaf', label: 'Decaf', color: '#64748b', outOfStock: true }
]

const packSwatches: SwatchItem[] = [
  { value: '250g', label: '250 g' },
  { value: '500g', label: '500 g', caption: 'Best value' },
  { value: '1kg', label: '1 kg' }
]

const originSwatches: SwatchItem[] = [
  { value: 'vietnam', label: 'Vietnam' },
  { value: 'ethiopia', label: 'Ethiopia' },
  { value: 'colombia', label: 'Colombia' }
]

const removeFilter = (tag: string) => {
  activeCategoryFilters.value = activeCategoryFilters.value.filter(item => item !== tag)
}

const resetFilters = () => {
  activeCategoryFilters.value = ['Organic', 'Fresh harvest']
  filterRoast.value = 'medium'
  filterOrigin.value = ['vietnam']
}

const filterRoastLabel = computed(() =>
  roastSwatches.find(item => item.value === filterRoast.value)?.label ?? String(filterRoast.value ?? ''))

const filterOriginLabel = computed(() => {
  const values = Array.isArray(filterOrigin.value)
    ? filterOrigin.value
    : (filterOrigin.value ? [filterOrigin.value] : [])

  return values
    .map(value => originSwatches.find(item => item.value === value)?.label ?? String(value))
    .join(', ')
})

// 2. Product Detail Preview
const selectedRoast = ref<SwatchValue>('medium')
const selectedPack = ref<SwatchValue>('500g')
const pdpQuantity = ref(1)

const pdpSpecs: DescriptionsItem[] = [
  { label: 'SKU', value: 'DLT-ROAST-500', copyable: true },
  { label: 'Region', value: 'Dalat Highlands, 1500m' },
  { label: 'Process', value: 'Washed Arabica' },
  { label: 'Weight', value: '500 g' },
  { label: 'Notes', value: 'Dark chocolate, citrus, caramel', span: 2 }
]

// 3. Cart state
type CartProduct = {
  id: string
  label: string
  description: string
  price: number
  quantity: number
}

const cartItems = reactive<CartProduct[]>([
  { id: 'coffee', label: 'Dalat Highlands Arabica', description: 'Medium roast · 500 g', price: 14.4, quantity: 1 },
  { id: 'honey', label: 'Wildflower Raw Honey', description: 'Glass jar · 350 g', price: 9.8, quantity: 2 }
])

const activeCartItems = computed(() => cartItems.filter(item => item.quantity > 0))
const cartCount = computed(() => activeCartItems.value.reduce((sum, item) => sum + item.quantity, 0))
const cartSubtotal = computed(() => activeCartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

const deliveryMethod = ref<string>('courier')
const paymentMethod = ref<string>('card')
const giftAddons = ref<string[]>([])

const deliveryPrice = computed(() => deliveryMethod.value === 'courier' ? 4.9 : deliveryMethod.value === 'locker' ? 2.5 : 0)
const addonsPrice = computed(() => giftAddons.value.includes('gift') ? 3 : 0)
const grandTotal = computed(() => cartSubtotal.value + deliveryPrice.value + addonsPrice.value)

const clearCart = () => {
  for (const item of cartItems) {
    item.quantity = 0
  }
}

const restoreCart = () => {
  cartItems[0].quantity = 1
  cartItems[1].quantity = 2
}

const cartTotals = computed<DescriptionsItem[]>(() => [
  { label: 'Subtotal', value: `$${cartSubtotal.value.toFixed(2)}` },
  { label: 'Delivery', value: deliveryPrice.value === 0 ? 'Free' : `$${deliveryPrice.value.toFixed(2)}` },
  ...(addonsPrice.value > 0 ? [{ label: 'Gift wrap', value: `$${addonsPrice.value.toFixed(2)}` }] : []),
  { label: 'Total', value: `$${grandTotal.value.toFixed(2)}` }
])

// 4. Checkout Steps & Order Tracking
const checkoutStep = ref(0)
const checkoutSteps: StepsItem[] = [
  { label: 'Cart', caption: 'Review' },
  { label: 'Delivery', caption: 'Shipping' },
  { label: 'Payment', caption: 'Billing' },
  { label: 'Done', caption: 'Tracking' }
]

const trackingEvents: TimelineItem[] = [
  { label: 'Order placed', timestamp: '10:02', description: 'Payment verified', status: 'success' },
  { label: 'Roasting & packing', timestamp: '11:30', description: 'Packed at Dalat Roastery', status: 'success' },
  { label: 'Handed to courier', timestamp: '14:15', description: 'Driver Minh is en route', status: 'active' },
  { label: 'Delivered', timestamp: 'Est. 16:30', status: 'muted' }
]
</script>

<template>
  <D1Page label="E-Commerce Showcase">
    <D1Section description="End-to-end mini storefront combining all 8 Wave 1 components (Drawer, Steps, Timeline, SelectionCard, Swatch, Descriptions, Tag, Result) with existing ProductCard, Price, Rating, Quantity, and CartItem.">
      <!-- 1. Storefront Toolbar + Filter Drawer + Mini-Cart Drawer -->
      <D1Group label="1. Catalog Toolbar, Filter Drawer & Mini-Cart Drawer">
        <DemoFlex style="justify-content: space-between; align-items: center">
          <DemoFlex style="align-items: center">
            <D1Button label="Filters" icon="tune" outline @click="filterDrawerOpen = true"/>
            <D1Tag
              v-for="tag in activeCategoryFilters"
              :key="tag"
              closable
              rounded-full
              palette="emerald"
              :label="tag"
              @close="removeFilter(tag)"
            />
            <D1Button
              v-if="activeCategoryFilters.length < 2"
              label="Reset"
              size="sm"
              text
              @click="resetFilters"
            />
          </DemoFlex>
          <D1Button
            :label="`Cart (${cartCount})`"
            icon="shopping_cart"
            @click="cartDrawerOpen = true"
          />
        </DemoFlex>

        <DemoFlex style="margin-top: 16px">
          <D1ProductCard
            style="flex: 1 1 260px"
            brand="Dalat Roastery"
            label="Dalat Highlands Arabica"
            description="Single-origin medium roast beans"
            stock="In stock"
            :price-attrs="{ value: 14.4, valueOld: 18, currency: 'USD', language: 'en-US' }"
            :rating-attrs="{ value: 4.8, count: 142 }"
          />
          <D1ProductCard
            style="flex: 1 1 260px"
            brand="Highland Apiary"
            label="Wildflower Raw Honey"
            description="Unfiltered organic mountain honey"
            stock="Low stock"
            :price-attrs="{ value: 9.8, currency: 'USD', language: 'en-US' }"
            :rating-attrs="{ value: 4.9, count: 87 }"
          />
        </DemoFlex>

        <!-- Filter Drawer (left) -->
        <D1Drawer
          v-model:open="filterDrawerOpen"
          position="left"
          width="sm"
          bars-label="Catalog Filters"
          bars-description="Refine coffee and pantry items"
        >
          <div style="display: flex; flex-direction: column; gap: 20px">
            <D1Swatch
              v-model="filterRoast"
              label="Roast level"
              shape="circle"
              :items="roastSwatches"
            />
            <D1Swatch
              v-model="filterOrigin"
              label="Origin"
              shape="pill"
              multiple
              :items="originSwatches"
            />
            <D1Descriptions
              dotted
              compact
              :items="[
                { label: 'Roast', value: filterRoastLabel },
                { label: 'Origins', value: filterOriginLabel || 'Any' }
              ]"
            />
          </div>
          <template #footer="{ classesWindow }">
            <D1Button :class="classesWindow.close" label="Reset" outline @click="resetFilters"/>
            <D1Button :class="classesWindow.close" label="Show results"/>
          </template>
        </D1Drawer>

        <!-- Mini-Cart Drawer (right) -->
        <D1Drawer
          v-model:open="cartDrawerOpen"
          position="right"
          width="md"
          bars-label="Mini-Cart"
          :bars-description="`${cartCount} item(s)`"
        >
          <div style="display: flex; flex-direction: column; gap: 16px">
            <template v-if="activeCartItems.length > 0">
              <D1CartItem
                v-for="item in activeCartItems"
                :key="item.id"
                :label="item.label"
                :description="item.description"
                :price="item.price * item.quantity"
                currency="USD"
                language="en-US"
                :quantity="item.quantity"
                compact
                @update:quantity="(value: number) => { item.quantity = value }"
                @remove="item.quantity = 0"
              />
              <D1Descriptions bordered dotted compact :items="cartTotals"/>
            </template>
            <D1Result
              v-else
              status="empty"
              compact
              label="Your cart is empty"
              description="Restore sample groceries to preview checkout."
            >
              <template #actions>
                <D1Button label="Restore sample items" size="sm" @click="restoreCart"/>
              </template>
            </D1Result>
          </div>
          <template #footer="{ classesWindow }">
            <D1Button v-if="activeCartItems.length > 0" label="Clear" outline @click="clearCart"/>
            <D1Button
              v-if="activeCartItems.length > 0"
              :class="classesWindow.close"
              label="Proceed to checkout"
              @click="checkoutStep = 1"
            />
          </template>
        </D1Drawer>
      </D1Group>

      <!-- 2. Product Detail Preview -->
      <D1Group label="2. Product Detail Preview (Swatch + Tag + Price + Rating + Quantity + Descriptions)">
        <DemoBox>
          <div style="display: flex; flex-direction: column; gap: 16px">
            <DemoFlex style="align-items: center">
              <D1Tag palette="emerald" dot label="In stock"/>
              <D1Tag palette="red" primary label="−20% Sale"/>
              <D1Tag palette="purple" icon="eco" outline label="Organic"/>
            </DemoFlex>
            <DemoFlex style="justify-content: space-between; align-items: center; flex-wrap: wrap">
              <div>
                <h3 class="d1-font--titleLarge">Dalat Highlands Arabica</h3>
                <D1Rating :value="4.8" :count="142"/>
              </div>
              <D1Price :value="14.4" :value-old="18" currency="USD" language="en-US"/>
            </DemoFlex>
            <DemoFlex style="gap: 24px">
              <D1Swatch v-model="selectedRoast" label="Roast profile" shape="circle" :items="roastSwatches"/>
              <D1Swatch v-model="selectedPack" label="Pack weight" shape="pill" :items="packSwatches"/>
            </DemoFlex>
            <DemoFlex style="align-items: center">
              <D1Quantity v-model="pdpQuantity" :min="0" :max="10" suffix="packs" language="en-US"/>
              <DemoValue label="Selected config" :value="`roast=${String(selectedRoast)}, pack=${String(selectedPack)}, qty=${pdpQuantity}`"/>
            </DemoFlex>
            <D1Descriptions
              label="Specifications"
              :columns="2"
              dotted
              bordered
              compact
              :items="pdpSpecs"
            />
          </div>
        </DemoBox>
      </D1Group>

      <!-- 3. Checkout Flow + Order Confirmation + Live Tracking -->
      <D1Group label="3. Interactive Checkout & Order Tracking (Steps + SelectionCard + Result + Descriptions + Timeline)">
        <DemoBox>
          <div style="display: flex; flex-direction: column; gap: 20px">
            <D1Steps
              v-model="checkoutStep"
              clickable
              :items="checkoutSteps"
            />

            <div v-if="checkoutStep === 0" style="display: flex; flex-direction: column; gap: 12px">
              <D1Descriptions label="Cart summary" dotted bordered :items="cartTotals"/>
              <DemoFlex>
                <D1Button label="Continue to Delivery" @click="checkoutStep = 1"/>
              </DemoFlex>
            </div>

            <div v-else-if="checkoutStep === 1" style="display: flex; flex-direction: column; gap: 12px">
              <D1SelectionCard
                v-model:selected="deliveryMethod"
                name="eco-delivery"
                value-variant="courier"
                icon="local_shipping"
                label="Express courier"
                meta="$4.90"
                badge="Fast"
                description="Tomorrow, 10:00–14:00"
                block
              />
              <D1SelectionCard
                v-model:selected="deliveryMethod"
                name="eco-delivery"
                value-variant="pickup"
                icon="storefront"
                label="Store pickup"
                meta="Free"
                description="Ready in 2 hours"
                block
              />
              <D1SelectionCard
                v-model:selected="giftAddons"
                multiple
                name="eco-addons"
                value-variant="gift"
                icon="card_giftcard"
                label="Gift wrapping"
                meta="+$3.00"
                compact
                block
              />
              <DemoFlex>
                <D1Button label="Back" outline @click="checkoutStep = 0"/>
                <D1Button label="Continue to Payment" @click="checkoutStep = 2"/>
              </DemoFlex>
            </div>

            <div v-else-if="checkoutStep === 2" style="display: flex; flex-direction: column; gap: 12px">
              <D1SelectionCard
                v-model:selected="paymentMethod"
                name="eco-payment"
                value-variant="card"
                icon="credit_card"
                label="Credit / Debit Card"
                meta="Instant"
                description="Visa •••• 4242"
                block
              />
              <D1SelectionCard
                v-model:selected="paymentMethod"
                name="eco-payment"
                value-variant="cod"
                icon="payments"
                label="Cash on delivery"
                meta="Fee $0"
                block
              />
              <D1Descriptions dotted compact :items="cartTotals"/>
              <DemoFlex>
                <D1Button label="Back" outline @click="checkoutStep = 1"/>
                <D1Button :label="`Pay $${grandTotal.toFixed(2)}`" @click="checkoutStep = 3"/>
              </DemoFlex>
            </div>

            <div v-else style="display: flex; flex-direction: column; gap: 20px">
              <D1Result
                status="success"
                compact
                label="Order confirmed!"
                subtitle="Order #ORD-2026-4812"
                description="We are roasting and packing your order."
              >
                <D1Descriptions
                  dotted
                  compact
                  :items="[
                    { label: 'Order ID', value: 'ORD-2026-4812', copyable: true },
                    { label: 'Payment', value: paymentMethod === 'card' ? 'Visa •••• 4242' : 'Cash on delivery' },
                    { label: 'Total paid', value: `$${grandTotal.toFixed(2)}` }
                  ]"
                />
                <template #actions>
                  <D1Button label="Start over" size="sm" outline @click="checkoutStep = 0"/>
                </template>
              </D1Result>

              <div>
                <h4 class="d1-font--titleMedium" style="margin-bottom: 12px">Live delivery tracking</h4>
                <D1Timeline :items="trackingEvents"/>
              </div>
            </div>
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
