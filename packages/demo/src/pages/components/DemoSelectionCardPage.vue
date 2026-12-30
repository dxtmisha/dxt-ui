<script setup lang="ts">
import { ref } from 'vue'
import type { SelectionCardEventData, SelectionCardExpose } from '@dxtmisha/constructor/SelectionCard'

import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const deliveryMethod = ref<string>('courier')
const addons = ref<string[]>(['gift'])
const standaloneValue = ref(false)
const eventLog = ref<string[]>([])

const exposedReference = ref<SelectionCardExpose>()
const exposeOutput = ref('selected=false')

const recordChange = (selected: boolean, data: SelectionCardEventData) => {
  eventLog.value = [`change: variant=${String(data.valueVariant)} selected=${selected} model=${String(data.value)}`, ...eventLog.value].slice(0, 6)
}

const runExpose = (action: 'toggle' | 'focus' | 'check') => {
  if (action === 'toggle') {
    const next = exposedReference.value?.toggle()
    exposeOutput.value = `toggle() -> ${String(next)}`
  } else if (action === 'focus') {
    exposedReference.value?.focus()
    exposeOutput.value = `focus() called, isSelected()=${String(exposedReference.value?.isSelected())}`
  } else {
    exposeOutput.value = `isSelected()=${String(exposedReference.value?.isSelected())}`
  }
}
</script>

<template>
  <D1Page label="SelectionCard">
    <D1Section description="Clickable radio and checkbox option cards wrapping native hidden inputs for delivery methods, payment options, and add-ons.">
      <D1Group label="1. Radio Group (Delivery Methods)">
        <div class="demo-selection-card-page__list">
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery"
            value-variant="courier"
            icon="local_shipping"
            label="Express courier"
            meta="$4.90"
            badge="Fast"
            description="Delivered tomorrow between 10:00 and 14:00"
            caption="Free over $50"
            block
            @change="recordChange"
          />
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery"
            value-variant="pickup"
            icon="storefront"
            label="Store pickup"
            meta="Free"
            description="Ready in 2 hours at Central Market"
            block
            @change="recordChange"
          />
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery"
            value-variant="locker"
            icon="lock"
            label="Parcel locker"
            meta="$2.50"
            description="Collect within 48 hours at a nearby locker"
            block
            @change="recordChange"
          />
        </div>
        <DemoValue label="Selected delivery" :value="deliveryMethod"/>
      </D1Group>

      <D1Group label="2. Checkbox Group (multiple) & Standalone Boolean Mode">
        <div class="demo-selection-card-page__list">
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons"
            value-variant="gift"
            icon="card_giftcard"
            label="Gift wrapping"
            meta="+$3.00"
            description="Eco-friendly kraft paper with satin ribbon"
            block
            @change="recordChange"
          />
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons"
            value-variant="card"
            icon="edit_note"
            label="Printed greeting card"
            meta="+$1.50"
            description="Include a personalized message"
            block
            @change="recordChange"
          />
          <D1SelectionCard
            v-model="standaloneValue"
            icon="eco"
            label="Leave at door (contactless)"
            meta="Free"
            description="Standalone boolean v-model mode"
            block
            @change="recordChange"
          />
        </div>
        <DemoValue label="State" :value="`addons=[${addons.join(', ')}], standalone=${standaloneValue}`"/>
      </D1Group>

      <D1Group label="3. Layouts: indicatorPosition=end, indicatorHide, horizontal, compact, invalid">
        <div class="demo-selection-card-page__list">
          <D1SelectionCard
            indicator-position="end"
            horizontal
            compact
            block
            label="Indicator at end (compact horizontal)"
            meta="$0.00"
          />
          <D1SelectionCard
            indicator-hide
            block
            label="Hidden indicator card"
            description="Visual indicator hidden; native input focus & click still active"
            meta="Select"
          />
          <D1SelectionCard
            invalid
            block
            label="Required selection"
            caption="Please select a valid payment card"
          />
        </div>
      </D1Group>

      <D1Group label="4. Sizes (sm / md / lg), roundedFull & Palettes">
        <DemoFlex align="start">
          <D1SelectionCard size="sm" :value="true" label="Size sm" meta="$1" style="flex: 1 1 200px"/>
          <D1SelectionCard size="md" :value="true" label="Size md" meta="$2" style="flex: 1 1 200px"/>
          <D1SelectionCard size="lg" :value="true" rounded-full label="Size lg roundedFull" meta="$3" style="flex: 1 1 220px"/>
        </DemoFlex>
        <DemoFlex>
          <D1SelectionCard palette="emerald" :value="true" label="Emerald palette" meta="Active" style="flex: 1 1 200px"/>
          <D1SelectionCard palette="amber" :value="true" label="Amber palette" meta="Active" style="flex: 1 1 200px"/>
          <D1SelectionCard palette="red" :value="true" label="Red palette" meta="Active" style="flex: 1 1 200px"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="5. Disabled, Readonly, Exposed API, RTL & Skeleton">
        <DemoFlex>
          <D1SelectionCard disabled label="Disabled card" description="Cannot be toggled" style="flex: 1 1 220px"/>
          <D1SelectionCard readonly :value="true" label="Readonly selected" description="Locked selection" style="flex: 1 1 220px"/>
          <D1SelectionCard ref="exposedReference" label="Exposed card" description="Use buttons below" style="flex: 1 1 220px"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="toggle()" size="sm" outline @click="runExpose('toggle')"/>
          <D1Button label="focus()" size="sm" outline @click="runExpose('focus')"/>
          <D1Button label="isSelected()" size="sm" outline @click="runExpose('check')"/>
        </DemoFlex>
        <DemoValue label="Expose result" :value="exposeOutput"/>
        <DemoFlex align="start">
          <D1SelectionCard dir="rtl" :value="true" block label="توصيل سريع" meta="مجاني" description="التسليم غداً" style="flex: 1 1 260px"/>
          <D1Skeleton :active="true" style="flex: 1 1 260px">
            <D1SelectionCard is-skeleton block icon="local_shipping" label="Loading option" meta="$4.90" description="Fetching rates..."/>
          </D1Skeleton>
        </DemoFlex>
        <DemoValue label="Event log" :value="eventLog.length ? eventLog.join(' | ') : 'Click any card above'"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-selection-card-page {
  &__list {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: ui.v('?sys.spacing.xs');
  }
}
</style>
