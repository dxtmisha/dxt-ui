<script setup lang="ts">
import { ref } from 'vue'
import type { ChartPieSimpleSlice } from '@dxtmisha/constructor/ChartPieSimple'
import {
  chartPieSimpleChannelItems,
  chartPieSimpleUnicodeItems
} from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const isDonut = ref<boolean>(true)
const legendPosition = ref<'right' | 'bottom'>('right')
const showLegend = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const isLoading = ref<boolean>(true)
const selectedSlice = ref<string>('none')

const onSelect = (slice: ChartPieSimpleSlice) => {
  selectedSlice.value = `${slice.label}: ${slice.formattedValue} (${slice.percentLabel})`
}
</script>

<template>
  <D1Page label="ChartPieSimple">
    <D1Section description="Standalone Pie and Donut proportion chart with dynamic center summary, synchronized interactive legend, adaptive layout, empty state, and skeleton loading">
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

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            size="sm"
            :primary="isDonut"
            :outline="!isDonut"
            :label="`donut: ${isDonut ? 'ON' : 'OFF'}`"
            @click="isDonut = !isDonut"
          />
          <D1Button
            size="sm"
            outline
            :label="`legendPosition: ${legendPosition}`"
            @click="legendPosition = legendPosition === 'right' ? 'bottom' : 'right'"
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
        </DemoFlex>
        <DemoBox>
          <D1ChartPieSimple
            data-testid="demo-chart-pie-simple-interactive"
            aria-label="Interactive pie chart"
            center-label="Total"
            :donut="isDonut"
            :legend-position="legendPosition"
            :show-legend="showLegend"
            :show-percent="showPercent"
            :data="chartPieSimpleChannelItems"
            @select="onSelect"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Skeleton Loading & Empty States">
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
              <D1Skeleton :active="isLoading">
                <D1ChartPieSimple
                  aria-label="Skeleton empty pie chart"
                  is-skeleton
                  :data="[]"
                />
              </D1Skeleton>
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

      <D1Group label="Dark Mode, Fallback Tonal Palette & Unicode">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main d1-padding--md">
              <D1ChartPieSimple
                aria-label="Dark mode donut chart"
                donut
                center-label="Users"
                :data="chartPieSimpleUnicodeItems"
              />
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartPieSimple
                aria-label="Monochrome fallback palette pie chart"
                palette="indigo"
                donut
                center-label="Fallback"
                :data="[
                  { label: 'Tier 1', value: 45 },
                  { label: 'Tier 2', value: 30 },
                  { label: 'Tier 3', value: 15 },
                  { label: 'Tier 4', value: 10 }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
