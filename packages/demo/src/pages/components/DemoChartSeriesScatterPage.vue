<script setup lang="ts">
import { ref } from 'vue'
import {
  chartScatterClusterA,
  chartScatterClusterB
} from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const shape = ref<'circle' | 'square' | 'diamond' | 'triangle'>('circle')
const pointStyle = ref<'filled' | 'tinted' | 'outlined'>('tinted')
const labelVisibility = ref<'none' | 'edge' | 'all'>('all')
const coloredLabel = ref<boolean>(false)
const focusIndex = ref<number | undefined>(undefined)
</script>

<template>
  <D1Page label="ChartSeriesScatter">
    <D1Section description="Cartesian scatter and bubble chart series integrated with Chart axes, grid, legend, focus, and tooltip">
      <D1Group label="Multi-Series Scatter & Bubble Inside Chart">
        <D1Chart
          data-testid="demo-chart-scatter-composed"
          aria-label="Correlation bubble chart"
          show-legend
          :min-x="0"
          :max-x="100"
          :min-y="0"
          :max-y="100"
          :data="[
            {
              name: 'enterprise',
              label: 'Enterprise',
              type: 'scatter',
              palette: 'teal',
              data: chartScatterClusterA,
              attrs: { shape: 'circle', pointStyle: 'tinted' }
            },
            {
              name: 'smb',
              label: 'SMB',
              type: 'scatter',
              palette: 'indigo',
              data: chartScatterClusterB,
              attrs: { shape: 'diamond', pointStyle: 'filled' }
            }
          ]"
        />
      </D1Group>

      <D1Group label="Interactive Shape, Style & Focus Controls">
        <DemoFlex>
          <D1Button
            v-for="item in (['circle', 'square', 'diamond', 'triangle'] as const)"
            :key="item"
            size="sm"
            :primary="shape === item"
            :outline="shape !== item"
            :label="`shape: ${item}`"
            @click="shape = item"
          />
          <D1Button
            v-for="item in (['filled', 'tinted', 'outlined'] as const)"
            :key="item"
            size="sm"
            :primary="pointStyle === item"
            :outline="pointStyle !== item"
            :label="`style: ${item}`"
            @click="pointStyle = item"
          />
          <D1Button
            size="sm"
            outline
            :label="`labels: ${labelVisibility}`"
            @click="labelVisibility = labelVisibility === 'all' ? 'edge' : labelVisibility === 'edge' ? 'none' : 'all'"
          />
          <D1Button
            size="sm"
            :primary="coloredLabel"
            :outline="!coloredLabel"
            :label="`coloredLabel: ${coloredLabel ? 'ON' : 'OFF'}`"
            @click="coloredLabel = !coloredLabel"
          />
          <D1Button
            size="sm"
            outline
            :label="`focusIndex: ${focusIndex ?? 'none'}`"
            @click="focusIndex = focusIndex === undefined ? 2 : focusIndex === 2 ? 4 : undefined"
          />
        </DemoFlex>
        <DemoBox>
          <div style="position: relative; width: 100%; height: 220px;">
            <D1ChartSeriesScatter
              data-testid="demo-chart-scatter-interactive"
              name="interactive"
              label="Interactive scatter"
              palette="emerald"
              :shape="shape"
              :point-style="pointStyle"
              :label-visibility="labelVisibility"
              :colored-label="coloredLabel"
              :focus-index="focusIndex"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="chartScatterClusterA"
            />
          </div>
        </DemoBox>
        <DemoValue
          label="State"
          :value="{ shape, pointStyle, labelVisibility, coloredLabel, focusIndex }"
        />
      </D1Group>

      <D1Group label="Dark Mode">
        <div class="d1-dark d1-main d1-padding--md">
          <D1Chart
            aria-label="Dark mode scatter chart"
            show-legend
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="[
              {
                name: 'darkScatter',
                label: 'Clusters',
                type: 'scatter',
                palette: 'amber',
                data: chartScatterClusterA,
                attrs: { pointStyle: 'outlined', shape: 'square' }
              }
            ]"
          />
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
