<script setup lang="ts">
import { ref } from 'vue'
import {
  chartSparklineTrendDown,
  chartSparklineTrendUp,
  chartSparklineVolatile
} from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const variant = ref<'line' | 'area' | 'bar'>('area')
const curve = ref<'smooth' | 'linear' | 'step'>('smooth')
const lineStyle = ref<'solid' | 'dashed' | 'dotted'>('solid')
const size = ref<'sm' | 'md' | 'lg'>('md')
const showEndPoint = ref<boolean>(true)
const showMinMax = ref<boolean>(false)
const maxPoints = ref<number | undefined>(undefined)
const isLoading = ref<boolean>(true)

const denseSparklineData = Array.from({ length: 1000 }, (_, index) => (
  Math.round((50 + Math.sin(index / 30) * 28 + (index === 480 ? 45 : 0)) * 10) / 10
))
</script>

<template>
  <D1Page label="ChartSparkline">
    <D1Section description="Compact axis-free inline trend chart for KPI cards, dashboards, and table rows with line/area/bar variants, curve/stroke styles, min/max markers, dark mode, RTL, skeleton loading, and boundary cases">
      <D1Group label="Variants (line, area, bar)">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <DemoFlex align="center">
                <span>Revenue +18%</span>
                <D1ChartSparkline
                  data-testid="demo-sparkline-line"
                  aria-label="Revenue upward trend"
                  variant="line"
                  palette="emerald"
                  :data="chartSparklineTrendUp"
                />
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <DemoFlex align="center">
                <span>Churn -9%</span>
                <D1ChartSparkline
                  data-testid="demo-sparkline-area"
                  aria-label="Churn downward trend"
                  variant="area"
                  palette="rose"
                  :data="chartSparklineTrendDown"
                />
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <DemoFlex align="center">
                <span>Requests / min</span>
                <D1ChartSparkline
                  data-testid="demo-sparkline-bar"
                  aria-label="Requests per minute"
                  variant="bar"
                  palette="indigo"
                  :data="chartSparklineVolatile"
                />
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            v-for="item in (['line', 'area', 'bar'] as const)"
            :key="item"
            size="xs"
            :primary="variant === item"
            :outline="variant !== item"
            :label="`variant: ${item}`"
            @click="variant = item"
          />
          <D1Button
            v-for="item in (['smooth', 'linear', 'step'] as const)"
            :key="item"
            size="xs"
            :primary="curve === item"
            :outline="curve !== item"
            :label="`curve: ${item}`"
            @click="curve = item"
          />
          <D1Button
            v-for="item in (['solid', 'dashed', 'dotted'] as const)"
            :key="item"
            size="xs"
            :primary="lineStyle === item"
            :outline="lineStyle !== item"
            :label="`lineStyle: ${item}`"
            @click="lineStyle = item"
          />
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
            :primary="showEndPoint"
            :outline="!showEndPoint"
            :label="`endPoint: ${showEndPoint ? 'ON' : 'OFF'}`"
            @click="showEndPoint = !showEndPoint"
          />
          <D1Button
            size="xs"
            :primary="showMinMax"
            :outline="!showMinMax"
            :label="`min/max: ${showMinMax ? 'ON' : 'OFF'}`"
            @click="showMinMax = !showMinMax"
          />
          <D1Button
            size="xs"
            :primary="maxPoints !== undefined"
            :outline="maxPoints === undefined"
            :label="`maxPoints (1000 pts): ${maxPoints ?? 'OFF'}`"
            @click="maxPoints = maxPoints === undefined ? 48 : (maxPoints === 48 ? 16 : undefined)"
          />
        </DemoFlex>
        <DemoBox>
          <D1ChartSparkline
            data-testid="demo-sparkline-interactive"
            aria-label="Interactive sparkline"
            palette="teal"
            :variant="variant"
            :curve="curve"
            :line-style="lineStyle"
            :size="size"
            :show-end-point="showEndPoint"
            :show-min-max="showMinMax"
            :max-points="maxPoints"
            :data="maxPoints !== undefined ? denseSparklineData : chartSparklineVolatile"
          />
        </DemoBox>
        <DemoValue
          label="State"
          :value="{ variant, curve, lineStyle, size, showEndPoint, showMinMax, maxPoints: maxPoints ?? 'OFF' }"
        />
      </D1Group>

      <D1Group label="Skeleton Loading, Dark Mode, RTL & Boundary Cases">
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
                <D1ChartSparkline
                  aria-label="Skeleton area sparkline"
                  variant="area"
                  is-skeleton
                  :data="chartSparklineTrendUp"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1Skeleton :active="isLoading">
                <D1ChartSparkline
                  aria-label="Skeleton bar sparkline"
                  variant="bar"
                  is-skeleton
                  :data="chartSparklineVolatile"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartSparkline aria-label="Empty sparkline" :data="[]"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <DemoFlex align="center">
                <D1ChartSparkline aria-label="Dark area" variant="area" palette="emerald" :data="chartSparklineTrendUp"/>
                <D1ChartSparkline aria-label="Dark bar" variant="bar" palette="sky" :data="chartSparklineVolatile"/>
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <DemoFlex align="center">
                <span>RTL + Flat / Single:</span>
                <D1ChartSparkline aria-label="Flat constant sparkline" variant="line" palette="amber" :data="[50, 50, 50, 50]"/>
                <D1ChartSparkline aria-label="Single point sparkline" variant="line" palette="purple" :data="[42]"/>
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <DemoFlex align="center">
                <span>Negative &amp; Per-Bar Palette:</span>
                <D1ChartSparkline
                  aria-label="Per-bar palette sparkline"
                  variant="bar"
                  :data="[
                    { value: 24, palette: 'indigo' },
                    { value: 42, palette: 'teal' },
                    { value: 68, palette: 'emerald' },
                    { value: 18, palette: 'rose' },
                    { value: 55, palette: 'amber' }
                  ]"
                />
              </DemoFlex>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
