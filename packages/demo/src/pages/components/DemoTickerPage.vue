<script setup lang="ts">
import { ref } from 'vue'

import DemoValue from '../../components/DemoValue.vue'

const list = [
  { label: 'City opens a new bridge across the river', href: '#bridge' },
  { label: 'Central bank keeps the rate unchanged', href: '#rate' },
  { label: 'Heavy rain expected at the weekend' }
]
const paused = ref(false)
</script>

<template>
  <D1Page label="Ticker">
    <D1Section description="Moving line of news. It stops on hover, on focus and by the button.">
      <D1Group label="With a label, controlled pause">
        <div data-testid="demo-ticker"><D1Ticker label="Breaking" :list="list" :paused="paused" @update:paused="paused = $event"/></div>
        <DemoValue label="Paused" :value="paused"/>
      </D1Group>
      <D1Group label="One short item, narrow container, without button and skeleton">
        <D1Ticker :list="[{ label: 'One news' }]"/>
        <div class="demo-ticker-page__box"><D1Ticker label="Breaking" :list="list" :duration="12"/></div>
        <D1Ticker :list="list" control-hide/>
        <D1Skeleton active><D1Ticker label="Breaking" :list="list" is-skeleton/></D1Skeleton>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-ticker-page {
  &__box {
    width: 360px;
    max-width: 100%;
  }

  &__wide {
    width: 720px;
    max-width: 100%;
  }
}
</style>
