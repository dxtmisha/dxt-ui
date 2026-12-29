<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartPieSimpleExpose,
  ChartPieSimpleSlice
} from '@dxtmisha/constructor/ChartPieSimple'
import {
  chartPieSimpleChannelItems,
  chartPieSimpleUnicodeItems
} from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const pieRef = ref<ChartPieSimpleExpose | null>(null)
const isDonut = ref<boolean>(true)
const legendPosition = ref<'right' | 'bottom'>('right')
const showLegend = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const interactive = ref<boolean>(true)
const padAngle = ref<number>(1.5)
const compact = ref<boolean>(false)
const isLoading = ref<boolean>(true)
const selectedSlice = ref<string>('none')
const exposeResult = ref<string>('No expose call yet')

const onSelect = (slice: ChartPieSimpleSlice): void => {
  selectedSlice.value = `${slice.label}: ${slice.formattedValue} (${slice.percentLabel})`
}

const onFocusSlice = (index: number | undefined): void => {
  pieRef.value?.setActiveIndex(index)
  exposeResult.value = `setActiveIndex(${String(index)}) => getActiveIndex() = ${String(pieRef.value?.getActiveIndex())}`
}

const activeState = computed(() => ({
  donut: isDonut.value,
  legendPosition: legendPosition.value,
  showLegend: showLegend.value,
  showPercent: showPercent.value,
  interactive: interactive.value,
  padAngle: padAngle.value,
  adaptive: compact.value ? 'compactAlways' : 'full'
}))
</script>

<template>
  <D1Page label="ChartPieSimple">
    <D1Section description="Standalone Pie and Donut proportion chart with dynamic center summary, synchronized interactive keyboard/pointer legend, slots, adaptive layout, dark mode, RTL, empty state, and skeleton loading">
      <D1Group label="Pie & Donut Comparison">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartPieSimple
                data-testid="demo-chart-pie-simple-donut"
                aria-label="Traffic channels donut chart"
                donut
                center-label="Sessions"
                :data="chartPieSimpleChannelItems"
                @select="onSelect"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartPieSimple
                data-testid="demo-chart-pie-simple-solid"
                aria-label="Traffic channels pie chart"
                legend-position="bottom"
                :data="chartPieSimpleChannelItems"
                @select="onSelect"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoValue label="Last selected slice" :value="selectedSlice"/>
      </D1Group>

      <D1Group label="Interactive Controls & Expose API">
        <DemoFlex>
          <D1Button
            size="xs"
            :primary="isDonut"
            :outline="!isDonut"
            :label="`donut: ${isDonut ? 'ON' : 'OFF'}`"
            @click="isDonut = !isDonut"
          />
          <D1Button
            size="xs"
            outline
            :label="`legendPosition: ${legendPosition}`"
            @click="legendPosition = legendPosition === 'right' ? 'bottom' : 'right'"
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
            :primary="interactive"
            :outline="!interactive"
            :label="`interactive: ${interactive ? 'ON' : 'OFF'}`"
            @click="interactive = !interactive"
          />
          <D1Button
            size="xs"
            outline
            :label="`padAngle: ${padAngle}°`"
            @click="padAngle = padAngle === 0 ? 1.5 : (padAngle === 1.5 ? 4 : 0)"
          />
          <D1Button
            size="xs"
            :primary="compact"
            :outline="!compact"
            :label="`adaptive: ${compact ? 'compactAlways' : 'full'}`"
            @click="compact = !compact"
          />
          <D1Button size="xs" outline label="Expose: Focus #1" @click="onFocusSlice(1)"/>
          <D1Button size="xs" outline label="Expose: Clear" @click="onFocusSlice(undefined)"/>
        </DemoFlex>
        <DemoBox>
          <D1ChartPieSimple
            ref="pieRef"
            data-testid="demo-chart-pie-simple-interactive"
            aria-label="Interactive pie chart"
            center-label="Total"
            :donut="isDonut"
            :legend-position="legendPosition"
            :show-legend="showLegend"
            :show-percent="showPercent"
            :interactive="interactive"
            :pad-angle="padAngle"
            :adaptive="compact ? 'compactAlways' : 'full'"
            :data="chartPieSimpleChannelItems"
            @select="onSelect"
          />
        </DemoBox>
        <DemoValue label="Active Props" :value="activeState"/>
        <DemoValue label="Expose Result" :value="exposeResult"/>
      </D1Group>

      <D1Group label="Skeleton Loading, Custom #center Slot & Empty States">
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
                <D1ChartPieSimple
                  aria-label="Skeleton donut chart"
                  donut
                  is-skeleton
                  center-label="Total"
                  :data="chartPieSimpleChannelItems"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartPieSimple
                aria-label="Custom center slot donut chart"
                donut
                :data="[{ label: 'Sole Share', value: 100, palette: 'emerald' }]"
              >
                <template #center="{ formattedTotal }">
                  <strong>{{ formattedTotal }}</strong>
                  <span class="d1-font--labelSmall">100% Single</span>
                </template>
              </D1ChartPieSimple>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartPieSimple
                aria-label="Empty pie chart"
                text-no-data="No breakdown data"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Dark Mode (.d1-dark), RTL & Fallback Tonal Palette">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="d1-dark d1-main">
              <D1ChartPieSimple
                aria-label="Dark mode donut chart"
                donut
                center-label="Users"
                :data="chartPieSimpleUnicodeItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <D1ChartPieSimple
                aria-label="RTL monochrome fallback palette pie chart"
                palette="indigo"
                donut
                center-label="المجموع"
                :data="[
                  { label: 'الفئة الأولى', value: 45 },
                  { label: 'الفئة الثانية', value: 30 },
                  { label: 'الفئة الثالثة', value: 15 },
                  { label: 'الفئة الرابعة', value: 10 }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
