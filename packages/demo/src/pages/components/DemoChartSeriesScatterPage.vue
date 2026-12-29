<script setup lang="ts">
import { computed, ref } from 'vue'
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
const showTrendLine = ref<boolean>(true)
const pointSize = ref<number | undefined>(undefined)
const focusIndex = ref<number | undefined>(undefined)

const perPointPaletteData = [
  { x: 15, y: 22, size: 12, palette: 'indigo' },
  { x: 32, y: 40, size: 20, palette: 'teal' },
  { x: 54, y: 58, size: 28, palette: 'emerald' },
  { x: 72, y: 74, size: 16, palette: 'amber' },
  { x: 88, y: 90, size: 32, palette: 'rose' }
]

const activeState = computed(() => ({
  shape: shape.value,
  pointStyle: pointStyle.value,
  labelVisibility: labelVisibility.value,
  coloredLabel: coloredLabel.value,
  showTrendLine: showTrendLine.value,
  pointSize: pointSize.value ?? 'bubble auto',
  focusIndex: focusIndex.value ?? 'none'
}))
</script>

<template>
  <D1Page label="ChartSeriesScatter">
    <D1Section description="Cartesian scatter and bubble chart series with shapes, point styles, OLS linear trend line, per-point palette overrides, uniform vs bubble sizing, dark mode, RTL, and standalone rendering">
      <D1Group label="Multi-Series Scatter, Bubble & OLS Trend Line Inside Chart">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-scatter__caption">Multi-Cluster Bubbles (circle + diamond)</div>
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
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-chart-scatter__caption">OLS Linear Regression Trend Line + Per-Point Palettes</div>
              <D1Chart
                data-testid="demo-chart-scatter-trend"
                aria-label="Scatter chart with OLS trend line"
                :min-x="0"
                :max-x="100"
                :min-y="0"
                :max-y="100"
                :data="[{
                  name: 'trendCluster',
                  label: 'Correlation',
                  type: 'scatter',
                  palette: 'teal',
                  data: perPointPaletteData,
                  attrs: { showTrendLine: true, pointStyle: 'tinted' }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Shape, Style, Trend Line & Focus Controls">
        <DemoFlex>
          <D1Button
            v-for="item in (['circle', 'square', 'diamond', 'triangle'] as const)"
            :key="item"
            size="xs"
            :primary="shape === item"
            :outline="shape !== item"
            :label="`shape: ${item}`"
            @click="shape = item"
          />
          <D1Button
            v-for="item in (['filled', 'tinted', 'outlined'] as const)"
            :key="item"
            size="xs"
            :primary="pointStyle === item"
            :outline="pointStyle !== item"
            :label="`style: ${item}`"
            @click="pointStyle = item"
          />
          <D1Button
            size="xs"
            outline
            :label="`labels: ${labelVisibility}`"
            @click="labelVisibility = labelVisibility === 'all' ? 'edge' : labelVisibility === 'edge' ? 'none' : 'all'"
          />
          <D1Button
            size="xs"
            :primary="coloredLabel"
            :outline="!coloredLabel"
            :label="`coloredLabel: ${coloredLabel ? 'ON' : 'OFF'}`"
            @click="coloredLabel = !coloredLabel"
          />
          <D1Button
            size="xs"
            :primary="showTrendLine"
            :outline="!showTrendLine"
            :label="`showTrendLine: ${showTrendLine ? 'ON' : 'OFF'}`"
            @click="showTrendLine = !showTrendLine"
          />
          <D1Button
            size="xs"
            outline
            :label="`pointSize: ${pointSize ?? 'auto'}`"
            @click="pointSize = pointSize === undefined ? 10 : (pointSize === 10 ? 18 : undefined)"
          />
          <D1Button
            size="xs"
            outline
            :label="`focusIndex: ${focusIndex ?? 'none'}`"
            @click="focusIndex = focusIndex === undefined ? 2 : focusIndex === 2 ? 4 : undefined"
          />
        </DemoFlex>
        <DemoBox>
          <div class="demo-chart-scatter__standalone">
            <D1ChartSeriesScatter
              data-testid="demo-chart-scatter-interactive"
              name="interactive"
              label="Interactive scatter"
              palette="emerald"
              :shape="shape"
              :point-style="pointStyle"
              :label-visibility="labelVisibility"
              :colored-label="coloredLabel"
              :show-trend-line="showTrendLine"
              :point-size="pointSize"
              :focus-index="focusIndex"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="6"
              :padding-y="10"
              :data="chartScatterClusterA"
            />
          </div>
        </DemoBox>
        <DemoValue label="State" :value="activeState"/>
      </D1Group>

      <D1Group label="Dark Mode (.d1-dark), RTL & Negative / Single-Point Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-chart-scatter__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                aria-label="Dark mode scatter chart"
                show-legend
                :min-x="0"
                :max-x="100"
                :min-y="0"
                :max-y="100"
                :data="[{
                  name: 'darkScatter',
                  label: 'Clusters',
                  type: 'scatter',
                  palette: 'amber',
                  data: chartScatterClusterA,
                  attrs: { pointStyle: 'outlined', shape: 'square', showTrendLine: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-chart-scatter__caption">RTL + Negative Quadrants Boundary</div>
              <D1Chart
                aria-label="RTL negative quadrant scatter chart"
                :min-x="-50"
                :max-x="50"
                :min-y="-50"
                :max-y="50"
                :data="[{
                  name: 'quadrants',
                  type: 'scatter',
                  palette: 'purple',
                  data: [
                    { x: -35, y: -25, size: 12 },
                    { x: -10, y: 15, size: 22 },
                    { x: 25, y: -10, size: 18 },
                    { x: 40, y: 38, size: 26 }
                  ],
                  attrs: { shape: 'triangle', showTrendLine: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-scatter {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__standalone {
    position: relative;
    width: 100%;
    height: ui.v('?ref.spacing.56');
  }
}
</style>
