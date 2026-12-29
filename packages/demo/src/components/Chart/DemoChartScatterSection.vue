<script setup lang="ts">
import type {
  ChartScatterPointShape,
  ChartScatterPointStyle,
  ChartSeriesList
} from '@dxtmisha/constructor/Chart'
import {
  chartScatterClusterA,
  chartScatterClusterB,
  chartScatterUniformData
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'

const scatterShapes: readonly ChartScatterPointShape[] = ['circle', 'square', 'diamond', 'triangle']
const scatterStyles: readonly ChartScatterPointStyle[] = ['filled', 'tinted', 'outlined']

const multiClusterBubbleSeries: ChartSeriesList = [
  {
    name: 'enterprise',
    label: 'Enterprise (Circle / Tinted)',
    type: 'scatter',
    palette: 'teal',
    data: chartScatterClusterA,
    attrs: {
      shape: 'circle',
      pointStyle: 'tinted'
    }
  },
  {
    name: 'smb',
    label: 'SMB (Diamond / Filled)',
    type: 'scatter',
    palette: 'indigo',
    data: chartScatterClusterB,
    attrs: {
      shape: 'diamond',
      pointStyle: 'filled'
    }
  }
]
</script>

<template>
  <D1Group label="Scatter & Bubble Chart: Shapes (circle, square, diamond, triangle) & Styles (filled, tinted, outlined)">
    <D1Grid>
      <D1GridItem
        v-for="shapeName in scatterShapes"
        :key="shapeName"
        base="12"
        md="3"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">shape: {{ shapeName }} (bubbles)</div>
          <D1Chart
            :data-testid="`demo-chart-scatter-shape-${shapeName}`"
            type="scatter"
            :aria-label="`Scatter chart shape ${shapeName}`"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="[{
              name: `scatter-${shapeName}`,
              type: 'scatter',
              palette: 'teal',
              data: chartScatterClusterA,
              attrs: { shape: shapeName, pointStyle: 'tinted' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="styleName in scatterStyles"
        :key="styleName"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">pointStyle: {{ styleName }}</div>
          <D1Chart
            :data-testid="`demo-chart-scatter-style-${styleName}`"
            type="scatter"
            :aria-label="`Scatter chart pointStyle ${styleName}`"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="[{
              name: `scatter-style-${styleName}`,
              type: 'scatter',
              palette: 'indigo',
              data: chartScatterClusterA,
              attrs: { pointStyle: styleName }
            }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Scatter & Bubble Chart: Multi-Cluster, Uniform PointSize, Bubble Scaling & Colored Labels">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">Multi-cluster Bubble + showLegend</div>
          <D1Chart
            data-testid="demo-chart-scatter-multi"
            type="scatter"
            aria-label="Multi-cluster scatter bubble chart"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="multiClusterBubbleSeries"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">Uniform pointSize: 14 + coloredLabel: true + labelVisibility: all</div>
          <D1Chart
            data-testid="demo-chart-scatter-uniform-labels"
            type="scatter"
            aria-label="Uniform scatter chart with colored labels"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            label-visibility="all"
            :data="[{
              name: 'uniformScatter',
              label: 'Uniform',
              type: 'scatter',
              palette: 'emerald',
              data: chartScatterUniformData,
              attrs: { pointSize: 14, coloredLabel: true, shape: 'square', pointStyle: 'outlined' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">Custom bubble bounds (minPointSize: 8, maxPointSize: 44)</div>
          <D1Chart
            data-testid="demo-chart-scatter-bubble-range"
            type="scatter"
            aria-label="Bubble chart with wide point size range"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="[{
              name: 'wideBubble',
              type: 'scatter',
              palette: 'rose',
              data: chartScatterClusterA,
              attrs: { minPointSize: 8, maxPointSize: 44, pointStyle: 'tinted' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">Horizontal direction: y + labelVisibility: edge</div>
          <D1Chart
            data-testid="demo-chart-scatter-direction-y"
            type="scatter"
            direction="y"
            aria-label="Horizontal scatter chart along Y axis"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            label-visibility="edge"
            :data="[{
              name: 'scatterY',
              type: 'scatter',
              palette: 'amber',
              data: chartScatterClusterA,
              attrs: { shape: 'triangle', pointStyle: 'filled' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-scatter__caption">showTrendLine: true (OLS regression) + per-point palette</div>
          <D1Chart
            data-testid="demo-chart-scatter-trend-line"
            type="scatter"
            aria-label="Scatter chart with OLS linear trend line and per-point highlight palettes"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="[{
              name: 'scatterTrend',
              type: 'scatter',
              palette: 'indigo',
              data: [
                { x: 10, y: 18, size: 14 },
                { x: 25, y: 34, size: 22 },
                { x: 45, y: 52, size: 30, palette: 'emerald' },
                { x: 65, y: 66, size: 20 },
                { x: 85, y: 88, size: 38, palette: 'rose' }
              ],
              attrs: { showTrendLine: true, pointStyle: 'tinted' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-scatter {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
