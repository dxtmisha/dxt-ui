<script setup lang="ts">
import { ref } from 'vue'
import { chartBulletSimpleKpiItems } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
const showTarget = ref<boolean>(true)
const showPercent = ref<boolean>(true)
const isLoading = ref<boolean>(true)
</script>

<template>
  <D1Page label="ChartBulletSimple">
    <D1Section description="Lightweight HTML/flex KPI bullet chart comparing actual progress against target benchmarks and threshold ranges">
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
            :primary="showTarget"
            :outline="!showTarget"
            :label="`showTarget: ${showTarget ? 'ON' : 'OFF'}`"
            @click="showTarget = !showTarget"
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
          <D1ChartBulletSimple
            data-testid="demo-bullet-interactive"
            aria-label="Quarterly KPI targets"
            :size="size"
            :show-target="showTarget"
            :show-percent="showPercent"
            :data="chartBulletSimpleKpiItems"
          />
        </DemoBox>
        <DemoValue label="State" :value="{ size, showTarget, showPercent }"/>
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
            <div class="d1-dark d1-main d1-padding--md">
              <D1ChartBulletSimple
                aria-label="Dark mode KPI bullet chart"
                :data="chartBulletSimpleKpiItems"
              />
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
