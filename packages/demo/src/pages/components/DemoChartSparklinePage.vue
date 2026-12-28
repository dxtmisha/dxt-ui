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
const showMinMax = ref<boolean>(false)
const isLoading = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartSparkline">
    <D1Section description="Compact axis-free inline trend chart for KPI cards, dashboards, and table rows">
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
            size="sm"
            :primary="variant === item"
            :outline="variant !== item"
            :label="`variant: ${item}`"
            @click="variant = item"
          />
          <D1Button
            v-for="item in (['smooth', 'linear', 'step'] as const)"
            :key="item"
            size="sm"
            :primary="curve === item"
            :outline="curve !== item"
            :label="`curve: ${item}`"
            @click="curve = item"
          />
          <D1Button
            v-for="item in (['solid', 'dashed', 'dotted'] as const)"
            :key="item"
            size="sm"
            :primary="lineStyle === item"
            :outline="lineStyle !== item"
            :label="`lineStyle: ${item}`"
            @click="lineStyle = item"
          />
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
            :primary="showMinMax"
            :outline="!showMinMax"
            :label="`min/max: ${showMinMax ? 'ON' : 'OFF'}`"
            @click="showMinMax = !showMinMax"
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
            :show-min-max="showMinMax"
            :data="chartSparklineVolatile"
          />
        </DemoBox>
        <DemoValue
          label="State"
          :value="{ variant, curve, lineStyle, size, showMinMax }"
        />
      </D1Group>

      <D1Group label="Skeleton Loading, Empty & Dark Mode">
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
              <D1ChartSparkline
                aria-label="Empty sparkline"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <div class="d1-dark d1-main d1-padding--md">
          <DemoFlex align="center">
            <D1ChartSparkline aria-label="Dark area" variant="area" palette="emerald" :data="chartSparklineTrendUp"/>
            <D1ChartSparkline aria-label="Dark bar" variant="bar" palette="sky" :data="chartSparklineVolatile"/>
          </DemoFlex>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
