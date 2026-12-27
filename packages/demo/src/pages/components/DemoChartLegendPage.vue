<script setup lang="ts">
import { ref } from 'vue'
import type { ChartLegendItem, ChartSeriesList } from '@dxtmisha/constructor/Chart'
import { chartCompactData } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const sampleItems: readonly ChartLegendItem[] = [
  { name: 'revenue', label: 'Revenue', palette: 'blue' },
  { name: 'cost', label: 'Cost', palette: 'red', variant: 'subtle' },
  { name: 'profit', label: 'Profit', palette: 'green' }
]

const duplicateItems: readonly ChartLegendItem[] = [
  { name: 'dup', label: 'First Duplicate', palette: 'indigo' },
  { name: 'dup', label: 'Second Duplicate', palette: 'teal' }
]

const contextSeries: ChartSeriesList = [
  { name: 'sales', label: 'Sales', palette: 'blue', data: chartCompactData },
  { name: 'target', label: 'Target', palette: 'teal', data: chartCompactData }
]

const selectedItem = ref<ChartLegendItem | null>(null)
const selectCount = ref<number>(0)
const isMounted = ref<boolean>(true)

const handleSelect = (entry: ChartLegendItem): void => {
  selectedItem.value = entry
  selectCount.value += 1
}

const resetSelection = (): void => {
  selectedItem.value = null
  selectCount.value = 0
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ChartLegend">
    <D1Section description="Accessible series legend list with native keyboard-operable buttons, palettes, variants, custom item slot, and select event">
      <D1Group label="Baseline & Interactive Select Event">
        <DemoBox class="demo-chart-legend-page__box">
          <D1ChartLegend
            data-testid="demo-legend-baseline"
            aria-label="Revenue legend"
            :items="sampleItems"
            @select="handleSelect"
          />
        </DemoBox>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-legend-reset"
            size="sm"
            outline
            label="Reset selection"
            @click="resetSelection"
          />
        </DemoFlex>
        <DemoValue data-testid="demo-legend-selected" label="Selected" :value="selectedItem"/>
        <DemoValue data-testid="demo-legend-count" label="Select count" :value="selectCount"/>
      </D1Group>

      <D1Group label="Custom Slot, Chart Context, Dark Mode & RTL">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-legend-page__box">
              <span class="demo-chart-legend-page__label d1-font--labelSmall">Custom #item slot</span>
              <D1ChartLegend
                data-testid="demo-legend-slot"
                aria-label="Custom slot legend"
                :items="sampleItems"
                @select="handleSelect"
              >
                <template #item="{ item, index }">
                  <span class="demo-chart-legend-page__custom-item d1-font--bodySmall">{{ index + 1 }}. {{ item.label }}</span>
                </template>
              </D1ChartLegend>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Chart
              data-testid="demo-legend-chart"
              aria-label="Chart with built-in legend"
              :data="contextSeries"
              show-legend
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-legend-page__dark">
              <span class="demo-chart-legend-page__label d1-font--labelSmall">Dark Mode</span>
              <D1ChartLegend
                data-testid="demo-legend-dark"
                aria-label="Dark mode legend"
                :items="sampleItems"
              />
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-legend-page__box">
                <span class="demo-chart-legend-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <D1ChartLegend
                  data-testid="demo-legend-rtl"
                  aria-label="RTL legend"
                  :items="sampleItems"
                />
              </DemoBox>
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Boundaries & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-legend-page__box">
              <span class="demo-chart-legend-page__label d1-font--labelSmall">Duplicate names (unique keys)</span>
              <D1ChartLegend
                data-testid="demo-legend-dup"
                aria-label="Duplicate names legend"
                :items="duplicateItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-legend-page__box">
              <span class="demo-chart-legend-page__label d1-font--labelSmall">Empty items</span>
              <D1ChartLegend
                data-testid="demo-legend-empty"
                aria-label="Empty legend"
                :items="[]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-legend-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartLegend' : 'Mount ChartLegend'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-legend-page__box">
          <D1ChartLegend
            v-if="isMounted"
            data-testid="demo-legend-lifecycle"
            aria-label="Lifecycle legend"
            :items="sampleItems"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-legend-page {
  &__box {
    min-width: 0;
    @include ui.padding(ui.v('?sys.spacing.md'));
  }

  &__label {
    display: inline-block;
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
