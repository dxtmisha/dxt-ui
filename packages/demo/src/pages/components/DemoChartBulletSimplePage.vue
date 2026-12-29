<script setup lang="ts">
import { ref } from 'vue'
import { chartBulletSimpleKpiItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
const showTarget = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const compact = ref<boolean>(false)
const isLoading = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartBulletSimple">
    <D1Section description="Lightweight HTML/flex KPI bullet chart comparing actual progress against target benchmarks and threshold ranges with adaptive compact layout, skeleton loading, dark mode, RTL, and boundary cases">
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
            :primary="showTarget"
            :outline="!showTarget"
            :label="`showTarget: ${showTarget ? 'ON' : 'OFF'}`"
            @click="showTarget = !showTarget"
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
            :primary="compact"
            :outline="!compact"
            :label="`adaptive: ${compact ? 'compactAlways' : 'full'}`"
            @click="compact = !compact"
          />
        </DemoFlex>
        <DemoBox>
          <D1ChartBulletSimple
            data-testid="demo-bullet-interactive"
            aria-label="Quarterly KPI targets"
            :size="size"
            :show-target="showTarget"
            :show-percent="showPercent"
            :adaptive="compact ? 'compactAlways' : 'full'"
            :data="chartBulletSimpleKpiItems"
          />
        </DemoBox>
        <DemoValue label="State" :value="{ size, showTarget, showPercent, adaptive: compact ? 'compactAlways' : 'full' }"/>
      </D1Group>

      <D1Group label="Skeleton, Empty (#empty slot), Dark Mode & RTL">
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
                <D1ChartBulletSimple
                  aria-label="Skeleton KPI bullet chart"
                  is-skeleton
                  :data="chartBulletSimpleKpiItems"
                />
              </D1Skeleton>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <D1ChartBulletSimple
                aria-label="Empty KPI bullet chart"
                text-no-data="No KPI metrics"
                :data="[]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <D1ChartBulletSimple
                aria-label="Dark mode KPI bullet chart"
                :data="chartBulletSimpleKpiItems"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <D1ChartBulletSimple
                aria-label="RTL KPI bullet chart"
                :data="[
                  { label: 'الإيرادات الفصلية', value: 84, target: 75, max: 100, ranges: [50, 80, 100], palette: 'emerald' },
                  { label: 'العملاء الجدد', value: 42, target: 60, max: 100, ranges: [40, 70, 100], palette: 'amber' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <D1ChartBulletSimple
                aria-label="Boundary KPI values"
                :data="[
                  { label: 'Zero Actual vs Target', value: 0, target: 50, max: 100, palette: 'slate' },
                  { label: 'Exceeded Target (>100%)', value: 128, target: 100, max: 140, ranges: [60, 100, 140], palette: 'teal' },
                  { label: 'Very Long Multilingual Label — 売上高達成率 🚀', value: 91, target: 90, max: 100, palette: 'indigo' }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
