<script setup lang="ts">
import { ref } from 'vue'

import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const image = toDemoPicture(2)
const features = [
  { icon: 'bolt', label: 'Fast delivery', description: 'We deliver the order within one day anywhere in the city.' },
  { icon: 'verified_user', label: 'Two-year warranty', description: 'Free repair or replacement.' },
  { icon: 'support_agent', label: 'Support 24/7', description: 'We answer in the chat at any time of day or night, on weekends and holidays too.' }
]
const more = [{ label: 'Details', value: 'details', text: true }]

const { eventName, onEvent } = useDemoEvent()
const horizontal = ref(false)
const center = ref(false)
const isSkeleton = ref(false)
</script>

<template>
  <D1Page label="FeatureCard">
    <D1Section description="One advantage of a product: icon or illustration, title, description and buttons.">
      <D1Group label="A row of cards">
        <DemoFlex>
          <D1Button label="Horizontal" :outline="!horizontal" :aria-pressed="horizontal" @click="horizontal = !horizontal"/>
          <D1Button label="Center" :outline="!center" :aria-pressed="center" @click="center = !center"/>
          <D1Button label="Skeleton" :outline="!isSkeleton" :aria-pressed="isSkeleton" @click="isSkeleton = !isSkeleton"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeleton">
          <div class="demo-feature-card-page__grid" data-testid="demo-feature-grid">
            <D1FeatureCard
              v-for="feature in features"
              :key="feature.icon"
              v-bind="feature"
              :horizontal="horizontal"
              :align="center ? 'center' : 'start'"
              :is-skeleton="isSkeleton"
              :actions-list="more"
              @actions="onEvent('actions')"
            />
          </div>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Link on the whole card, illustration and minimal cards">
        <div class="demo-feature-card-page__grid">
          <D1FeatureCard icon="link" label="Whole card is a link" description="The button stays clickable on its own." href="#feature" :actions-list="more" data-testid="demo-feature-link"/>
          <D1FeatureCard :image="image" label="With an illustration" description="An image instead of an icon."/>
          <D1FeatureCard label="Only a title"/>
          <D1FeatureCard icon="edit_note" label="Averylongwordwithoutanyspacesthatmustnotbreakthelayoutofthecard" description="Slots below.">
            <template #default>Extra content from the default slot</template>
          </D1FeatureCard>
        </div>
        <DemoValue label="Last event" :value="eventName"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-feature-card-page {
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
    width: 100%;
  }
}
</style>
