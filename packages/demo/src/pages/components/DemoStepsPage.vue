<script setup lang="ts">
import { ref } from 'vue'
import type { StepsEventData, StepsExpose, StepsItem } from '@dxtmisha/constructor/Steps'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const checkoutSteps: StepsItem[] = [
  { label: 'Cart', caption: '3 items', description: 'Review items' },
  { label: 'Delivery', caption: 'Courier', description: 'Choose address' },
  { label: 'Payment', description: 'Card or cash' },
  { label: 'Done', description: 'Order confirmation' }
]

const iconSteps: StepsItem[] = [
  { label: 'Cart', icon: 'shopping_cart' },
  { label: 'Shipping', icon: 'local_shipping' },
  { label: 'Payment', icon: 'credit_card' },
  { label: 'Complete', icon: 'task_alt' }
]

const freeStep = ref(1)
const linearStep = ref(2)
const exposedStep = ref(0)
const stepsReference = ref<StepsExpose>()
const eventLog = ref<string[]>([])

const recordChange = (index: number, data: StepsEventData) => {
  eventLog.value = [`change: index=${index} label="${data.item.label}" status=${data.status}`, ...eventLog.value].slice(0, 6)
}

const runExpose = (action: 'prev' | 'next' | 'last' | 'reset') => {
  if (action === 'prev') {
    exposedStep.value = stepsReference.value?.previous() ?? 0
  } else if (action === 'next') {
    exposedStep.value = stepsReference.value?.next() ?? 0
  } else if (action === 'last') {
    exposedStep.value = stepsReference.value?.setCurrent(3) ?? 0
  } else {
    exposedStep.value = stepsReference.value?.setCurrent(0) ?? 0
  }
}
</script>

<template>
  <D1Page label="Steps">
    <D1Section description="Multi-step progress indicator for checkout flows, onboarding wizards, and status tracking.">
      <D1Group label="1. Clickable Free Navigation vs Linear Navigation">
        <DemoBox>
          <DemoValue label="clickable (any step)" :value="String(freeStep)"/>
          <D1Steps v-model="freeStep" clickable :items="checkoutSteps" @change="recordChange"/>
        </DemoBox>
        <DemoBox>
          <DemoFlex align="center" justify="between" style="margin-bottom: 8px">
            <DemoValue label="clickable + linear (cannot skip ahead)" :value="String(linearStep)"/>
            <D1Button v-if="linearStep < 2" label="Reset to 2" size="sm" outline @click="linearStep = 2"/>
          </DemoFlex>
          <D1Steps v-model="linearStep" clickable linear :items="checkoutSteps" @change="recordChange"/>
        </DemoBox>
        <DemoValue label="Event log" :value="eventLog.length ? eventLog.join(' | ') : 'Click a step above'"/>
      </D1Group>

      <D1Group label="2. Vertical Direction, labelPlacement=vertical, Dot Mode & Error Status">
        <DemoFlex>
          <DemoBox style="flex: 1 1 280px">
            <DemoValue label="direction=vertical + error status" value=""/>
            <D1Steps
              direction="vertical"
              :value="1"
              status="error"
              :items="[
                { label: 'Order placed', description: 'Confirmed at 09:15' },
                { label: 'Payment failed', description: 'Please update card details' },
                { label: 'Dispatch', disabled: true }
              ]"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 420px">
            <DemoValue label="labelPlacement=vertical + dot" value=""/>
            <D1Steps
              dot
              label-placement="vertical"
              :value="1"
              :items="checkoutSteps"
            />
            <DemoValue label="custom icons" value="" style="margin-top: 24px"/>
            <D1Steps
              :value="2"
              label-placement="vertical"
              :items="iconSteps"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="3. Sizes (sm / md / lg) & Palettes">
        <DemoBox>
          <DemoValue label="size=sm" value=""/>
          <D1Steps size="sm" :value="1" :items="checkoutSteps"/>
        </DemoBox>
        <DemoBox>
          <DemoValue label="size=md" value=""/>
          <D1Steps size="md" :value="1" :items="checkoutSteps"/>
        </DemoBox>
        <DemoBox>
          <DemoValue label="size=lg + emerald palette" value=""/>
          <D1Steps size="lg" palette="emerald" :value="2" :items="checkoutSteps"/>
        </DemoBox>
      </D1Group>

      <D1Group label="4. Exposed API, Disabled, Readonly, RTL & Skeleton">
        <DemoBox>
          <D1Steps ref="stepsReference" v-model="exposedStep" clickable :items="checkoutSteps" @change="recordChange"/>
          <DemoFlex style="margin-top: 12px">
            <D1Button label="previous()" size="sm" outline @click="runExpose('prev')"/>
            <D1Button label="next()" size="sm" outline @click="runExpose('next')"/>
            <D1Button label="setCurrent(3)" size="sm" outline @click="runExpose('last')"/>
            <D1Button label="setCurrent(0)" size="sm" outline @click="runExpose('reset')"/>
          </DemoFlex>
        </DemoBox>
        <DemoFlex>
          <DemoBox style="flex: 1 1 420px">
            <DemoValue label="disabled" value=""/>
            <D1Steps disabled clickable :value="1" :items="checkoutSteps.slice(0, 3)"/>
          </DemoBox>
          <DemoBox style="flex: 1 1 420px">
            <DemoValue label="readonly" value=""/>
            <D1Steps readonly clickable :value="1" :items="checkoutSteps.slice(0, 3)"/>
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <DemoBox style="flex: 1 1 420px">
            <DemoValue label="RTL direction" value=""/>
            <D1Steps
              dir="rtl"
              :value="1"
              :items="[
                { label: 'السلة' },
                { label: 'التوصيل' },
                { label: 'الدفع' }
              ]"
            />
          </DemoBox>
          <DemoBox style="flex: 1 1 420px">
            <DemoValue label="Skeleton active" value=""/>
            <D1Skeleton :active="true">
              <D1Steps is-skeleton :items="checkoutSteps.slice(0, 3)"/>
            </D1Skeleton>
          </DemoBox>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
