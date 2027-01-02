<script setup lang="ts">
import { computed, ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const yearly = ref(false)
const center = ref(false)
const isSkeleton = ref(false)

const plans = computed(() => [
  {
    label: 'Start',
    description: 'For one person',
    price: 0,
    features: ['1 project', '1 GB of storage', { label: 'Support', included: false }],
    actionsList: [{ label: 'Start for free', value: 'start', outline: true }]
  },
  {
    label: 'Pro',
    badge: 'Popular',
    featured: true,
    description: 'For teams that publish every day',
    price: yearly.value ? 120 : 12,
    priceOld: yearly.value ? 144 : undefined,
    features: ['10 projects', '50 GB of storage', 'Support'],
    actionsList: [{ label: 'Choose Pro', value: 'pro' }]
  },
  {
    label: 'Business',
    description: 'For companies',
    price: yearly.value ? 490 : 49,
    features: ['Unlimited projects', '1 TB of storage', 'Support 24/7', 'Single sign-on and an audit log of every action'],
    actionsList: [{ label: 'Contact us', value: 'business', outline: true }]
  }
])
</script>

<template>
  <D1Page label="PricingCard">
    <D1Section description="One plan: name, badge, price with a period, list of features and buttons.">
      <D1Group label="Plans side by side">
        <DemoFlex>
          <D1Button label="Yearly" :outline="!yearly" :aria-pressed="yearly" @click="yearly = !yearly"/>
          <D1Button label="Center" :outline="!center" :aria-pressed="center" @click="center = !center"/>
          <D1Button label="Skeleton" :outline="!isSkeleton" :aria-pressed="isSkeleton" @click="isSkeleton = !isSkeleton"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeleton">
          <div class="demo-pricing-card-page__grid" data-testid="demo-pricing-grid">
            <D1PricingCard
              v-for="plan in plans"
              :key="plan.label"
              v-bind="plan"
              currency="USD"
              :period="yearly ? '/ year' : '/ month'"
              :align="center ? 'center' : 'start'"
              :is-skeleton="isSkeleton"
              @actions="onEvent(plan.label)"
            />
          </div>
        </D1Skeleton>
        <DemoValue label="Chosen plan" :value="eventName"/>
      </D1Group>

      <D1Group label="Slots and minimal card">
        <div class="demo-pricing-card-page__grid" data-testid="demo-pricing-slots">
          <D1PricingCard label="Enterprise" :features="['Everything']">
            <template #price>On request</template>
            <template #feature="{ label }">{{ label }} and more</template>
            <template #default>Billed once a year</template>
          </D1PricingCard>
          <D1PricingCard label="Only a name"/>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-pricing-card-page {
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
    width: 100%;
  }
}
</style>
