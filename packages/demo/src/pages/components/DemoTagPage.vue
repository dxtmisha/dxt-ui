<script setup lang="ts">
import { ref } from 'vue'

import DemoValue from '../../components/DemoValue.vue'

const initialFilters = ['Organic', 'Gluten-free', 'Free delivery', 'Local farm', 'Discount −20%']
const activeFilters = ref<string[]>([...initialFilters])
const closeLog = ref<string[]>([])

const removeFilter = (filter: string) => {
  activeFilters.value = activeFilters.value.filter(item => item !== filter)
  closeLog.value = [`close: "${filter}"`, ...closeLog.value].slice(0, 6)
}

const resetFilters = () => {
  activeFilters.value = [...initialFilters]
  closeLog.value = []
}
</script>

<template>
  <D1Page label="Tag">
    <D1Section description="Static inline status, promo, and category labels with optional dot indicator, icon, and closable dismiss button.">
      <D1Group label="1. Visual Styles (tonal, primary, outline) & roundedFull">
        <div class="demo-tag-page__row">
          <D1Tag tonal label="Tonal (default)"/>
          <D1Tag primary label="Primary"/>
          <D1Tag outline label="Outline"/>
          <D1Tag tonal rounded-full label="Tonal pill"/>
          <D1Tag primary rounded-full label="Primary pill"/>
          <D1Tag outline rounded-full label="Outline pill"/>
        </div>
      </D1Group>

      <D1Group label="2. Sizes (sm / md / lg) & Palettes">
        <div class="demo-tag-page__row">
          <D1Tag size="sm" icon="local_offer" label="Size sm"/>
          <D1Tag size="md" icon="local_offer" label="Size md"/>
          <D1Tag size="lg" icon="local_offer" label="Size lg"/>
          <D1Tag size="sm" dot rounded-full label="sm dot"/>
          <D1Tag size="lg" dot rounded-full label="lg dot"/>
        </div>
        <div class="demo-tag-page__row">
          <D1Tag palette="emerald" dot label="In stock"/>
          <D1Tag palette="red" primary label="−20% Sale"/>
          <D1Tag palette="amber" outline label="Low stock"/>
          <D1Tag palette="blue" dot label="Shipped"/>
          <D1Tag palette="purple" icon="auto_awesome" label="New"/>
          <D1Tag palette="slate" outline label="Archived"/>
        </div>
      </D1Group>

      <D1Group label="3. Closable Dismissible Active Filters & Event Log">
        <div class="demo-tag-page__panel">
          <div class="demo-tag-page__row">
            <D1Tag
              v-for="filter in activeFilters"
              :key="filter"
              closable
              rounded-full
              :label="filter"
              @close="removeFilter(filter)"
            />
            <D1Button v-if="activeFilters.length < initialFilters.length" label="Reset tags" size="sm" outline @click="resetFilters"/>
          </div>
        </div>
        <DemoValue label="Close event log" :value="closeLog.length ? closeLog.join(' | ') : 'Click × on any tag'"/>
      </D1Group>

      <D1Group label="4. States, Truncation, Custom Tag, RTL & Skeleton">
        <div class="demo-tag-page__row">
          <D1Tag disabled closable label="Disabled"/>
          <D1Tag readonly closable label="Readonly"/>
          <D1Tag hide label="Hidden tag"/>
          <D1Tag tag="div" outline label="tag=div"/>
          <div style="width: 140px">
            <D1Tag dot label="Very long promotional label truncated cleanly"/>
          </div>
          <D1Tag dir="rtl" dot closable palette="emerald" label="متوفر في المخزون"/>
          <D1Skeleton :active="true">
            <D1Tag is-skeleton label="Loading"/>
          </D1Skeleton>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-tag-page {
  &__row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ui.v('?sys.spacing.xs');
  }

  &__panel {
    padding: ui.v('?sys.spacing.sm') ui.v('?sys.spacing.md');
    border-style: solid;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    border-radius: ui.v('?sys.rounded.md');
  }
}
</style>
