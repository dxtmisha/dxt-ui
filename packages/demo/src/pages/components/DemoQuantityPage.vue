<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { QuantityEventData, QuantityExpose } from '@dxtmisha/constructor/Quantity'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

// 1. Controlled flow + event log
const controlledValue = ref(0)
const eventLog = ref<string[]>([])

const recordEvent = (name: string, value: number, data: QuantityEventData) => {
  eventLog.value = [
    `${name}: value=${value} (prev=${data.previous}, source=${data.source})`,
    ...eventLog.value
  ].slice(0, 8)
}

const clearLog = () => {
  eventLog.value = []
}

// 2. Weighted & decimal cases
const weightApples = ref(0)
const weightCheese = ref(0.5)
const weightIntermediate = ref(0.55)
const unitWeight = ref(1.5)

// 3. Always-open & non-removable cases
const alwaysOpenZero = ref(0)
const nonRemovableMinOne = ref(1)
const nonRemovableMinZero = ref(1)
const zeroMaxValue = ref(0)

// 4. Editable cases
const editableInteger = ref(2)
const editableDecimal = ref(1)
const editableDecimalRu = ref(0.5)
const editableLockedMin = ref(2)
const editableResettable = ref(2)

// 5. Visual variants
const sizeSm = ref(0)
const sizeMd = ref(1)
const sizeLg = ref(2)
const roundedValue = ref(1)
const sizeEditableSm = ref(1)
const sizeEditableMd = ref(1.5)
const sizeEditableLg = ref(2)
const sizeEditableRounded = ref(1)
const blockValue = ref(0)
const blockActiveValue = ref(2)
const paletteValues = reactive({
  emerald: 1,
  red: 1,
  blue: 0,
  orange: 2
})

// 6. Custom & slots
const localizedValue = ref(0)
const customIconsValue = ref(0)
const textOnlyAddValue = ref(0)
const iconOnlyCartValue = ref(0)
const iconOnlyPlusValue = ref(0)
const outlinedButtonsValue = ref(1)
const slottedCollapsedValue = ref(0)
const slottedActiveValue = ref(2)

// 7. Exposed API
const exposedRef = ref<QuantityExpose>()
const exposedOutput = ref('value=0')

const syncExposed = (action: string, returned?: number) => {
  const current = exposedRef.value?.getValue() ?? 0
  exposedOutput.value = returned !== undefined
    ? `${action} -> returned=${returned}, getValue()=${current}`
    : `${action} -> getValue()=${current}`
}

const runExposed = (action: 'getValue' | 'add' | 'increment' | 'decrement' | 'set4' | 'remove' | 'focus') => {
  switch (action) {
    case 'getValue':
      syncExposed('getValue()')
      break
    case 'add':
      syncExposed('add()', exposedRef.value?.add())
      break
    case 'increment':
      syncExposed('increment()', exposedRef.value?.increment())
      break
    case 'decrement':
      syncExposed('decrement()', exposedRef.value?.decrement())
      break
    case 'set4':
      syncExposed('setValue(4)', exposedRef.value?.setValue(4))
      break
    case 'remove':
      syncExposed('remove()', exposedRef.value?.remove())
      break
    case 'focus':
      exposedRef.value?.focus()
      syncExposed('focus()')
      break
  }
}

// 8. Realistic grocery mini-catalog
const groceryItems = reactive([
  { id: 'milk', title: 'Organic Milk 3.2%', unitPrice: 120, min: 0, step: 1, max: 12, suffix: 'pcs', quantity: 0 },
  { id: 'apples', title: 'Gala Apples (weighted)', unitPrice: 180, min: 0.5, step: 0.1, max: 5, suffix: 'kg', quantity: 0.5 },
  { id: 'bread', title: 'Sourdough Bread (max 3)', unitPrice: 95, min: 0, step: 1, max: 3, suffix: 'pcs', quantity: 0 }
])

const grocerySummary = computed(() => {
  const activeCount = groceryItems.filter(item => item.quantity > 0).length
  const totalCost = groceryItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  return `items=${activeCount}, total=${Math.round(totalCost)} RUB`
})

// 9. Interactive playground
const playgroundValue = ref(0)
const playgroundSize = ref<'sm' | 'md' | 'lg'>('md')
const playgroundMin = ref(0)
const playgroundStep = ref(1)
const playgroundMax = ref<number | undefined>(10)
const playgroundRemovable = ref(true)
const playgroundAlwaysOpen = ref(false)
const playgroundEditable = ref(false)
const playgroundBlock = ref(false)
const playgroundLabelHide = ref(false)
const playgroundRoundedFull = ref(false)
const playgroundDisabled = ref(false)
const playgroundReadonly = ref(false)
const playgroundSkeleton = ref(false)
const playgroundLanguage = ref('en-US')
const playgroundPalette = ref<'emerald' | 'blue' | 'red' | undefined>(undefined)

const playgroundState = computed(() => `value=${playgroundValue.value}, size=${playgroundSize.value}, min=${playgroundMin.value}, step=${playgroundStep.value}, max=${String(playgroundMax.value)}, removable=${playgroundRemovable.value}, alwaysOpen=${playgroundAlwaysOpen.value}, editable=${playgroundEditable.value}, labelHide=${playgroundLabelHide.value}`)

const cycleSize = () => {
  playgroundSize.value = playgroundSize.value === 'sm' ? 'md' : playgroundSize.value === 'md' ? 'lg' : 'sm'
}

const cycleStep = () => {
  playgroundStep.value = playgroundStep.value === 1 ? 0.5 : playgroundStep.value === 0.5 ? 0.1 : 1
}

const cycleMin = () => {
  playgroundMin.value = playgroundMin.value === 0 ? 0.5 : playgroundMin.value === 0.5 ? 1 : 0
}

const cycleMax = () => {
  playgroundMax.value = playgroundMax.value === 10 ? 3 : playgroundMax.value === 3 ? undefined : 10
}

const cyclePalette = () => {
  playgroundPalette.value = playgroundPalette.value === undefined
    ? 'emerald'
    : playgroundPalette.value === 'emerald'
      ? 'blue'
      : playgroundPalette.value === 'blue'
        ? 'red'
        : undefined
}
</script>

<template>
  <D1Page label="Quantity">
    <D1Section description="Collapsible add-to-cart button and minus/plus quantity stepper with decimal precision, remove threshold, always-open mode, and optional editable spinbutton input.">
      <!-- 1. Default & Controlled Flow + Events -->
      <D1Group label="1. Default Add-to-Cart -> Stepper -> Remove Flow (Controlled v-model & Events)">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-controlled">
            <DemoValue label="Controlled v-model" :value="String(controlledValue)"/>
            <D1Quantity
              v-model="controlledValue"
              language="en-US"
              @add="(value, data) => recordEvent('add', value, data)"
              @increment="(value, data) => recordEvent('increment', value, data)"
              @decrement="(value, data) => recordEvent('decrement', value, data)"
              @remove="(value, data) => recordEvent('remove', value, data)"
              @change="(value, data) => recordEvent('change', value, data)"
            />
          </DemoBox>
          <DemoBox>
            <DemoValue label="External updates" value=""/>
            <DemoFlex>
              <D1Button label="Set 0" size="sm" outline @click="controlledValue = 0"/>
              <D1Button label="Set 1" size="sm" outline @click="controlledValue = 1"/>
              <D1Button label="Set 5" size="sm" outline @click="controlledValue = 5"/>
              <D1Button label="Clear log" size="sm" outline @click="clearLog"/>
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <DemoValue label="Uncontrolled (initial 0)" value=""/>
            <D1Quantity :value="0" language="en-US" data-testid="demo-quantity-uncontrolled-zero"/>
          </DemoBox>
          <DemoBox>
            <DemoValue label="Uncontrolled (initial 3)" value=""/>
            <D1Quantity :value="3" language="en-US" data-testid="demo-quantity-uncontrolled-three"/>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Event log (latest first)" :value="eventLog.length ? eventLog.join(' | ') : 'No events yet'" data-testid="demo-quantity-event-log"/>
      </D1Group>

      <!-- 2. Weighted & Decimal Steps -->
      <D1Group label="2. Weighted & Decimal Steps, Prefix/Suffix, Units & Locales">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-decimal-apples">
            <DemoValue label="min=0.5, step=0.1, max=3" :value="`${weightApples} kg`"/>
            <D1Quantity
              v-model="weightApples"
              :min="0.5"
              :step="0.1"
              :max="3"
              prefix="~"
              suffix="kg"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-decimal-cheese">
            <DemoValue label="step=0.25, max=2 (ru-RU)" :value="`${weightCheese} кг`"/>
            <D1Quantity
              v-model="weightCheese"
              :min="0.25"
              :step="0.25"
              :max="2"
              suffix="кг"
              language="ru-RU"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-decimal-intermediate">
            <DemoValue label="0.55 -> 0.5 -> remove" :value="String(weightIntermediate)"/>
            <D1Quantity
              v-model="weightIntermediate"
              :min="0.5"
              :step="0.1"
              suffix="kg"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-unit">
            <DemoValue label="Intl unit='kilogram'" :value="String(unitWeight)"/>
            <D1Quantity
              v-model="unitWeight"
              :min="0.5"
              :step="0.5"
              unit="kilogram"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-rtl">
            <DemoValue label="RTL (ar-SA)" value="2"/>
            <D1Quantity dir="rtl" :value="2" suffix="كغ" language="ar-SA"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 3. Always-Open & Non-Removable Modes -->
      <D1Group label="3. Always-Open, Non-Removable & Zero-Max Boundaries">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-always-open">
            <DemoValue label="always-open (starts at 0)" :value="String(alwaysOpenZero)"/>
            <D1Quantity v-model="alwaysOpenZero" always-open language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-non-removable-min1">
            <DemoValue label="always-open, min=1, removable=false" :value="String(nonRemovableMinOne)"/>
            <D1Quantity v-model="nonRemovableMinOne" always-open :min="1" :removable="false" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-non-removable-min0">
            <DemoValue label="always-open, min=0, removable=false" :value="String(nonRemovableMinZero)"/>
            <D1Quantity v-model="nonRemovableMinZero" always-open :min="0" :removable="false" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-max-zero">
            <DemoValue label="max=0 (out of stock)" :value="String(zeroMaxValue)"/>
            <D1Quantity v-model="zeroMaxValue" :max="0" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 4. Editable Keyboard Input -->
      <D1Group label="4. Editable Masked Spinbutton Input & Mobile Keyboards (numeric / decimal)">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-editable-integer">
            <DemoValue label="Integer mask (step=1, inputmode=numeric, pattern=[0-9]*)" :value="`${editableInteger} pcs`"/>
            <D1Quantity
              v-model="editableInteger"
              editable
              :step="1"
              :max="99"
              suffix="pcs"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-editable-decimal">
            <DemoValue label="Decimal mask (step=0.5, inputmode=decimal, en-US)" :value="`${editableDecimal} kg`"/>
            <D1Quantity
              v-model="editableDecimal"
              editable
              :step="0.5"
              :max="10"
              suffix="kg"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-editable-decimal-ru">
            <DemoValue label="Decimal mask 2 digits (step=0.25, ru-RU: ',' or '.')" :value="`${editableDecimalRu} кг`"/>
            <D1Quantity
              v-model="editableDecimalRu"
              editable
              :step="0.25"
              :max="5"
              suffix="кг"
              language="ru-RU"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-editable-locked">
            <DemoValue label="editable, always-open, min=1, removable=false" :value="String(editableLockedMin)"/>
            <D1Quantity
              v-model="editableLockedMin"
              editable
              always-open
              :min="1"
              :max="20"
              :removable="false"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-editable-reset">
            <DemoValue label="External reset clears draft" :value="String(editableResettable)"/>
            <DemoFlex>
              <D1Quantity v-model="editableResettable" editable :max="99" language="en-US"/>
              <D1Button label="Reset to 1" size="sm" outline @click="editableResettable = 1"/>
            </DemoFlex>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 5. Sizes, Shapes, Block & Palettes -->
      <D1Group label="5. Sizes (sm / md / lg), RoundedFull, Block Width & Palettes">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-size-sm">
            <DemoValue label="size=sm" :value="String(sizeSm)"/>
            <D1Quantity v-model="sizeSm" size="sm" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-size-md">
            <DemoValue label="size=md (default)" :value="String(sizeMd)"/>
            <D1Quantity v-model="sizeMd" size="md" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-size-lg">
            <DemoValue label="size=lg" :value="String(sizeLg)"/>
            <D1Quantity v-model="sizeLg" size="lg" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-rounded">
            <DemoValue label="rounded-full" :value="String(roundedValue)"/>
            <D1Quantity v-model="roundedValue" rounded-full language="en-US"/>
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-size-sm-editable">
            <DemoValue label="size=sm + editable" :value="`${sizeEditableSm} pcs`"/>
            <D1Quantity v-model="sizeEditableSm" size="sm" editable suffix="pcs" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-size-md-editable">
            <DemoValue label="size=md + editable" :value="`${sizeEditableMd} kg`"/>
            <D1Quantity v-model="sizeEditableMd" size="md" editable :step="0.5" suffix="kg" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-size-lg-editable">
            <DemoValue label="size=lg + editable" :value="`${sizeEditableLg} pcs`"/>
            <D1Quantity v-model="sizeEditableLg" size="lg" editable suffix="pcs" language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-rounded-editable">
            <DemoValue label="rounded-full + editable" :value="String(sizeEditableRounded)"/>
            <D1Quantity v-model="sizeEditableRounded" rounded-full editable language="en-US"/>
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <DemoBox style="width: 260px" data-testid="demo-quantity-block-collapsed">
            <DemoValue label="block (260px, collapsed)" :value="String(blockValue)"/>
            <D1Quantity v-model="blockValue" block language="en-US"/>
          </DemoBox>
          <DemoBox style="width: 260px" data-testid="demo-quantity-block-active">
            <DemoValue label="block (260px, active)" :value="String(blockActiveValue)"/>
            <D1Quantity v-model="blockActiveValue" block suffix="pcs" language="en-US"/>
          </DemoBox>
          <DemoBox style="width: 160px" data-testid="demo-quantity-narrow">
            <DemoValue label="narrow (160px)" value=""/>
            <D1Quantity :value="12" block size="sm" language="en-US"/>
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <DemoBox v-for="color in (['emerald', 'red', 'blue', 'orange'] as const)" :key="color">
            <DemoValue :label="`palette=${color}`" :value="String(paletteValues[color])"/>
            <D1Quantity v-model="paletteValues[color]" :palette="color" language="en-US"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 6. Disabled, Readonly & Skeleton States -->
      <D1Group label="6. Disabled, Readonly & Skeleton States">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-disabled-zero">
            <DemoValue label="disabled (0)" value=""/>
            <D1Quantity :value="0" disabled language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-disabled-active">
            <DemoValue label="disabled (2)" value=""/>
            <D1Quantity :value="2" disabled language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-disabled-editable">
            <DemoValue label="disabled + editable" value=""/>
            <D1Quantity :value="2" disabled editable language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-readonly">
            <DemoValue label="readonly (2, editable)" value=""/>
            <D1Quantity :value="2" readonly editable language="en-US"/>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-skeleton-collapsed">
            <DemoValue label="skeleton (collapsed)" value=""/>
            <D1Skeleton active>
              <D1Quantity :value="0" is-skeleton language="en-US"/>
            </D1Skeleton>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-skeleton-active">
            <DemoValue label="skeleton (active)" value=""/>
            <D1Skeleton active>
              <D1Quantity :value="2" is-skeleton language="en-US"/>
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 7. Localization, Custom Icons & Child Attrs -->
      <D1Group label="7. Custom Texts, Icons & Button/Input Attributes">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-localized">
            <DemoValue label="Russian labels" :value="String(localizedValue)"/>
            <D1Quantity
              v-model="localizedValue"
              text-add-to-cart="В корзину"
              text-decrement="Уменьшить"
              text-delete="Убрать из корзины"
              text-increment="Увеличить"
              aria-label="Количество молока"
              suffix="шт"
              language="ru-RU"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-custom-icons">
            <DemoValue label="Custom icons" :value="String(customIconsValue)"/>
            <D1Quantity
              v-model="customIconsValue"
              icon-add="shopping_bag"
              icon-delete="close"
              text-add-to-cart="Add bag"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-text-only-add">
            <DemoValue label="Text-only add (iconAdd='')" :value="String(textOnlyAddValue)"/>
            <D1Quantity
              v-model="textOnlyAddValue"
              icon-add=""
              text-add-to-cart="Buy"
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-label-hide-cart">
            <DemoValue label="label-hide (cart icon only)" :value="String(iconOnlyCartValue)"/>
            <D1Quantity
              v-model="iconOnlyCartValue"
              label-hide
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-label-hide-plus">
            <DemoValue label="label-hide + icon-add='add' + rounded-full" :value="String(iconOnlyPlusValue)"/>
            <D1Quantity
              v-model="iconOnlyPlusValue"
              label-hide
              icon-add="add"
              rounded-full
              language="en-US"
            />
          </DemoBox>
          <DemoBox data-testid="demo-quantity-outlined-buttons">
            <DemoValue label="button*Attrs overrides" :value="String(outlinedButtonsValue)"/>
            <D1Quantity
              v-model="outlinedButtonsValue"
              :button-add-attrs="{ outline: true }"
              :button-decrement-attrs="{ secondary: false, outline: true }"
              :button-increment-attrs="{ secondary: false, outline: true }"
              language="en-US"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 8. All Slots -->
      <D1Group label="8. Custom Slots (#add, #decrement, #prefix, #value, #suffix, #increment, #default)">
        <DemoFlex>
          <DemoBox data-testid="demo-quantity-slot-add">
            <DemoValue label="Custom #add slot" :value="String(slottedCollapsedValue)"/>
            <D1Quantity v-model="slottedCollapsedValue" language="en-US">
              <template #add="{ add }">
                <D1Button label="Quick add +1" size="sm" outline @click="add"/>
              </template>
            </D1Quantity>
          </DemoBox>
          <DemoBox data-testid="demo-quantity-slot-all">
            <DemoValue label="All stepper slots" :value="String(slottedActiveValue)"/>
            <D1Quantity v-model="slottedActiveValue" language="en-US">
              <template #decrement="{ decrement, atRemoveThreshold }">
                <D1Button :label="atRemoveThreshold ? 'Del' : '-'" size="sm" outline @click="decrement"/>
              </template>
              <template #prefix>[</template>
              <template #value="{ value: current }">
                <strong>{{ current }}</strong>
              </template>
              <template #suffix>pcs]</template>
              <template #increment="{ increment }">
                <D1Button label="+" size="sm" outline @click="increment"/>
              </template>
              <template #default="{ active }">
                <span style="margin-inline-start: 6px">{{ active ? 'in cart' : 'empty' }}</span>
              </template>
            </D1Quantity>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 9. Exposed API -->
      <D1Group label="9. Exposed API (getValue, setValue, add, increment, decrement, remove, focus)">
        <DemoFlex>
          <D1Button label="getValue()" size="sm" outline @click="runExposed('getValue')"/>
          <D1Button label="add()" size="sm" outline @click="runExposed('add')"/>
          <D1Button label="increment()" size="sm" outline @click="runExposed('increment')"/>
          <D1Button label="decrement()" size="sm" outline @click="runExposed('decrement')"/>
          <D1Button label="setValue(4)" size="sm" outline @click="runExposed('set4')"/>
          <D1Button label="remove()" size="sm" outline @click="runExposed('remove')"/>
          <D1Button label="focus()" size="sm" outline @click="runExposed('focus')"/>
        </DemoFlex>
        <DemoBox data-testid="demo-quantity-exposed">
          <D1Quantity ref="exposedRef" :value="0" :max="10" editable language="en-US"/>
        </DemoBox>
        <DemoValue label="Exposed result" :value="exposedOutput" data-testid="demo-quantity-exposed-output"/>
      </D1Group>

      <!-- 10. Grocery Store Composition -->
      <D1Group label="10. Grocery Store Composition (Product Cards + Mini Cart)">
        <DemoFlex>
          <DemoBox
            v-for="product in groceryItems"
            :key="product.id"
            style="width: 240px"
            :data-testid="`demo-quantity-grocery-${product.id}`"
          >
            <DemoValue :label="product.title" :value="`${product.unitPrice} RUB / ${product.suffix}`"/>
            <D1Quantity
              v-model="product.quantity"
              :min="product.min"
              :step="product.step"
              :max="product.max"
              :suffix="product.suffix"
              block
              palette="emerald"
              language="en-US"
            />
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Mini cart summary" :value="grocerySummary" data-testid="demo-quantity-grocery-summary"/>
      </D1Group>

      <!-- 11. Interactive Playground -->
      <D1Group label="11. Interactive Playground">
        <DemoFlex>
          <D1Button label="size" size="sm" outline @click="cycleSize"/>
          <D1Button label="step" size="sm" outline @click="cycleStep"/>
          <D1Button label="min" size="sm" outline @click="cycleMin"/>
          <D1Button label="max" size="sm" outline @click="cycleMax"/>
          <D1Button label="removable" size="sm" outline @click="playgroundRemovable = !playgroundRemovable"/>
          <D1Button label="alwaysOpen" size="sm" outline @click="playgroundAlwaysOpen = !playgroundAlwaysOpen"/>
          <D1Button label="editable" size="sm" outline @click="playgroundEditable = !playgroundEditable"/>
          <D1Button label="block" size="sm" outline @click="playgroundBlock = !playgroundBlock"/>
          <D1Button label="labelHide" size="sm" outline @click="playgroundLabelHide = !playgroundLabelHide"/>
          <D1Button label="roundedFull" size="sm" outline @click="playgroundRoundedFull = !playgroundRoundedFull"/>
          <D1Button label="disabled" size="sm" outline @click="playgroundDisabled = !playgroundDisabled"/>
          <D1Button label="readonly" size="sm" outline @click="playgroundReadonly = !playgroundReadonly"/>
          <D1Button label="skeleton" size="sm" outline @click="playgroundSkeleton = !playgroundSkeleton"/>
          <D1Button label="en-US / ru-RU" size="sm" outline @click="playgroundLanguage = playgroundLanguage === 'en-US' ? 'ru-RU' : 'en-US'"/>
          <D1Button label="palette" size="sm" outline @click="cyclePalette"/>
          <D1Button label="reset 0" size="sm" outline @click="playgroundValue = 0"/>
        </DemoFlex>
        <DemoBox style="width: 300px" data-testid="demo-quantity-playground">
          <D1Skeleton :active="playgroundSkeleton">
            <D1Quantity
              v-model="playgroundValue"
              :size="playgroundSize"
              :min="playgroundMin"
              :step="playgroundStep"
              :max="playgroundMax"
              :removable="playgroundRemovable"
              :always-open="playgroundAlwaysOpen"
              :editable="playgroundEditable"
              :block="playgroundBlock"
              :label-hide="playgroundLabelHide"
              :rounded-full="playgroundRoundedFull"
              :disabled="playgroundDisabled"
              :readonly="playgroundReadonly"
              :is-skeleton="playgroundSkeleton"
              :language="playgroundLanguage"
              :palette="playgroundPalette"
              suffix="kg"
            />
          </D1Skeleton>
        </DemoBox>
        <DemoValue label="Playground state" :value="playgroundState"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
