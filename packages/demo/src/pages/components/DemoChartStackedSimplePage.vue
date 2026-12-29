<script setup lang="ts">
import { ref } from 'vue'
import type {
  ChartStackedSimpleExpose,
  ChartStackedSimpleSegment
} from '@dxtmisha/constructor/ChartStackedSimple'
import { chartStackedSimpleLanguageItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const stackedRef = ref<ChartStackedSimpleExpose | null>(null)
const size = ref<'sm' | 'md' | 'lg'>('md')
const showLegend = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const showValues = ref<boolean>(true)
const interactive = ref<boolean>(true)
const compact = ref<boolean>(false)
const isLoading = ref<boolean>(true)
const selectedSegment = ref<string>('none')
const exposeResult = ref<string>('No expose call yet')

const onSelect = (segment: ChartStackedSimpleSegment): void => {
  selectedSegment.value = `${segment.label}: ${segment.percentLabel}`
}

const onFocusSegment = (index: number | undefined): void => {
  stackedRef.value?.setActiveIndex(index)
  exposeResult.value = `setActiveIndex(${String(index)}) => getActiveIndex() = ${String(stackedRef.value?.getActiveIndex())}`
}
</script>

<template>
  <D1Page label="ChartStackedSimple">
    <D1Section description="Lightweight HTML/flex 100% stacked proportional breakdown bar with synchronized interactive keyboard/pointer legend, adaptive compact mode, dark mode, RTL, skeleton loading, and boundary cases">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoFlex>
          <D1Button
            v-for="item in (['sm', 'md', 'lg'] as const)"
            :key="item"
            size="xs"
            :primary="size === item"
            :outline="size !== item"
            :label="`size: ${item}`"
            @click="size = item"
          />
          <D1Button
            size="xs"
            :primary="showLegend"
            :outline="!showLegend"
            :label="`showLegend: ${showLegend ? 'ON' : 'OFF'}`"
            @click="showLegend = !showLegend"
          />
          <D1Button
            size="xs"
            :primary="showPercent"
            :outline="!showPercent"
            :label="`showPercent: ${showPercent ? 'ON' : 'OFF'}`"
            @click="showPercent = !showPercent"
          />
          <D1Button
            size="xs"
            :primary="showValues"
            :outline="!showValues"
            :label="`showValues: ${showValues ? 'ON' : 'OFF'}`"
            @click="showValues = !showValues"
          />
          <D1Button
            size="xs"
            :primary="interactive"
            :outline="!interactive"
            :label="`interactive: ${interactive ? 'ON' : 'OFF'}`"
            @click="interactive = !interactive"
          />
          <D1Button
            size="xs"
            :primary="compact"
            :outline="!compact"
            :label="`adaptive: ${compact ? 'compactAlways' : 'full'}`"
            @click="compact = !compact"
          />
          <D1Button size="xs" outline label="Expose: Focus #0" @click="onFocusSegment(0)"/>
          <D1Button size="xs" outline label="Expose: Clear" @click="onFocusSegment(undefined)"/>
        </DemoFlex>
        <DemoBox>
          <D1ChartStackedSimple
            ref="stackedRef"
            data-testid="demo-stacked-interactive"
            aria-label="Repository language breakdown"
            :size="size"
            :show-legend="showLegend"
            :show-percent="showPercent"
            :show-values="showValues"
            :interactive="interactive"
            :adaptive="compact ? 'compactAlways' : 'full'"
            :data="chartStackedSimpleLanguageItems"
            @select="onSelect"
          />
        </DemoBox>
        <DemoValue label="Selected segment" :value="selectedSegment"/>
        <DemoValue label="Expose Result" :value="exposeResult"/>
      </D1Group>

      <D1Group label="Skeleton, Empty, Dark Mode, RTL & Tiny Sliver Boundaries">
        <DemoFlex align="center">
          <D1Button
            size="xs"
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
            <DemoBox class="d1-dark d1-main">
              <D1ChartStackedSimple
                aria-label="Dark mode stacked bar"
                :data="chartStackedSimpleLanguageItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <D1ChartStackedSimple
                aria-label="RTL stacked bar"
                :data="[
                  { label: 'الوثائق', value: 52, palette: 'indigo' },
                  { label: 'الوسائط', value: 33, palette: 'teal' },
                  { label: 'النسخ الاحتياطية', value: 15, palette: 'amber' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartStackedSimple
                aria-label="Extreme sliver and single dominant share"
                :data="[
                  { label: 'Dominant Core', value: 985, palette: 'emerald' },
                  { label: 'Sub-1% Sliver', value: 5, palette: 'rose' },
                  { label: 'Tiny Trace', value: 2, palette: 'amber' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
