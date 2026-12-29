<script setup lang="ts">
import { ref } from 'vue'
import type { ChartStackedSimpleSegment } from '@dxtmisha/constructor/ChartStackedSimple'
import { chartStackedSimpleLanguageItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
const showLegend = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const showValues = ref<boolean>(true)
const isLoading = ref<boolean>(true)
const selectedSegment = ref<string>('none')

const onSelect = (segment: ChartStackedSimpleSegment) => {
  selectedSegment.value = `${segment.label}: ${segment.percentLabel}`
}
</script>

<template>
  <D1Page label="ChartStackedSimple">
    <D1Section description="Lightweight HTML/flex 100% stacked proportional breakdown bar with synchronized interactive legend">
      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            v-for="item in (['sm', 'md', 'lg'] as const)"
            :key="item"
            size="sm"
            :primary="size === item"
            :outline="size !== item"
            :label="`size: ${item}`"
            @click="size = item"
          />
          <D1Button
            size="sm"
            :primary="showLegend"
            :outline="!showLegend"
            :label="`showLegend: ${showLegend ? 'ON' : 'OFF'}`"
            @click="showLegend = !showLegend"
          />
          <D1Button
            size="sm"
            :primary="showPercent"
            :outline="!showPercent"
            :label="`showPercent: ${showPercent ? 'ON' : 'OFF'}`"
            @click="showPercent = !showPercent"
          />
          <D1Button
            size="sm"
            :primary="showValues"
            :outline="!showValues"
            :label="`showValues: ${showValues ? 'ON' : 'OFF'}`"
            @click="showValues = !showValues"
          />
        </DemoFlex>
        <DemoBox>
          <D1ChartStackedSimple
            data-testid="demo-stacked-interactive"
            aria-label="Repository language breakdown"
            :size="size"
            :show-legend="showLegend"
            :show-percent="showPercent"
            :show-values="showValues"
            :data="chartStackedSimpleLanguageItems"
            @select="onSelect"
          />
        </DemoBox>
        <DemoValue label="Selected segment" :value="selectedSegment"/>
      </D1Group>

      <D1Group label="Skeleton, Empty & Dark Mode">
        <DemoFlex align="center">
          <D1Button
            size="sm"
            :primary="isLoading"
            :outline="!isLoading"
            :label="`Skeleton: ${isLoading ? 'ON' : 'OFF'}`"
            @click="isLoading = !isLoading"
          />
        </DemoFlex>
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1Skeleton :active="isLoading">
                <D1ChartStackedSimple
                  aria-label="Skeleton stacked bar"
                  is-skeleton
                  :data="chartStackedSimpleLanguageItems"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartStackedSimple
                aria-label="Empty stacked bar"
                text-no-data="No breakdown data"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <div class="d1-dark d1-main d1-padding--md">
              <D1ChartStackedSimple
                aria-label="Dark mode stacked bar"
                :data="chartStackedSimpleLanguageItems"
              />
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
