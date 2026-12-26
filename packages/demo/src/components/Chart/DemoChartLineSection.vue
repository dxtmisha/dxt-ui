<script setup lang="ts">
import type { ChartLineSize, ChartLineVariant, ChartSeriesList } from '@dxtmisha/constructor/Chart'
import {
  chartAxisScaleData,
  chartGridLinesFull,
  chartMonthlyDataA,
  chartMultiSeries,
  chartSeriesPrimary
} from '../../media/chart/chartDemoData'

const lineVariants: readonly ChartLineVariant[] = [
  'explicit',
  'mute',
  'solid',
  'onsubtle',
  'ghost'
]

const lineSizes: readonly ChartLineSize[] = [
  'sm',
  'md',
  'lg',
  'xl'
]

const overlaySeries: ChartSeriesList = [
  {
    ...chartMultiSeries[0],
    attrs: {
      variant: 'onsubtle',
      showLabel: 'none'
    }
  },
  {
    ...chartMultiSeries[1],
    attrs: {
      variant: 'mute'
    }
  },
  chartMultiSeries[2]
]

const legendSeries: ChartSeriesList = [
  {
    ...chartMultiSeries[0],
    label: 'Refunds',
    attrs: {
      variant: 'onsubtle',
      showLabel: 'none'
    }
  },
  {
    ...chartMultiSeries[1],
    label: 'Orders',
    attrs: {
      variant: 'mute'
    }
  },
  {
    ...chartMultiSeries[2],
    label: 'Revenue'
  }
]
</script>

<template>
  <D1Group label="Line Chart: Baseline, Multi-Series & Legend">
    <D1Chart
      data-testid="demo-chart-baseline"
      aria-label="Baseline monthly revenue line chart"
      :data="[chartSeriesPrimary]"
      :grid-line="chartGridLinesFull"
      :line-x="0"
    />
    <D1Grid>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-overlay-grouped"
          aria-label="Multi-series line chart with grouped tooltip"
          :data="overlaySeries"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-overlay-ungrouped"
          aria-label="Multi-series line chart with ungrouped tooltip"
          :data="overlaySeries"
          :grid-line="chartGridLinesFull"
          :line-x="0"
          :group-tooltip="false"
        />
      </D1GridItem>
    </D1Grid>
    <D1Chart
      data-testid="demo-chart-line-legend"
      aria-label="Multi-series line chart with legend"
      :data="legendSeries"
      :grid-line="chartGridLinesFull"
      :line-x="0"
      legend
    />
  </D1Group>

  <D1Group label="Line Chart: Variants (explicit, mute, solid, onsubtle, ghost)">
    <D1Grid>
      <D1GridItem
        v-for="variantName in lineVariants"
        :key="variantName"
        base="12"
        md="4"
      >
        <D1Chart
          :data-testid="`demo-chart-line-variant-${variantName}`"
          :aria-label="`Line chart variant ${variantName}`"
          :data="[{ ...chartSeriesPrimary, attrs: { variant: variantName } }]"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Style Modifiers & Stroke Sizes">
    <D1Grid>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-no-background"
          aria-label="Line chart without gradient background"
          :data="[{ ...chartSeriesPrimary, attrs: { showBackground: false } }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-direct"
          aria-label="Direct straight-segment line chart"
          :data="[{ ...chartSeriesPrimary, attrs: { direct: true } }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-gradient"
          aria-label="Palette gradient line chart"
          :data="[{
            ...chartSeriesPrimary,
            palette: 'rose',
            attrs: {
              lineSize: 'xl',
              paletteGradient: ['sky', 'rose'],
              showBackground: false,
              showPoint: 'none'
            }
          }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-dasharray"
          aria-label="Dashed line chart"
          :data="[{ ...chartSeriesPrimary, palette: 'violet', attrs: { dasharray: true } }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-ghost-stroke"
          aria-label="Ghost opacity line chart"
          :data="[{ ...chartSeriesPrimary, palette: 'teal', attrs: { lineGhost: true } }]"
        />
      </D1GridItem>
    </D1Grid>
    <D1Grid>
      <D1GridItem
        v-for="sizeName in lineSizes"
        :key="sizeName"
        base="12"
        md="3"
      >
        <D1Chart
          :data-testid="`demo-chart-line-size-${sizeName}`"
          :aria-label="`Line chart stroke size ${sizeName}`"
          :data="[{ ...chartSeriesPrimary, palette: 'indigo', attrs: { lineSize: sizeName } }]"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Point & Label Visibility, Horizontal, Disabled & Empty">
    <D1Grid>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-point-start"
          aria-label="Line chart with point only at start"
          :data="[{ ...chartSeriesPrimary, palette: 'teal' }]"
          show-item-point="start"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-point-end"
          aria-label="Line chart with point only at end"
          :data="[{ ...chartSeriesPrimary, palette: 'teal' }]"
          show-item-point="end"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-point-none"
          aria-label="Line chart with points hidden"
          :data="[{ ...chartSeriesPrimary, palette: 'teal' }]"
          show-item-point="none"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-label-start"
          aria-label="Line chart with label only at start"
          :data="[{ ...chartSeriesPrimary, palette: 'emerald' }]"
          show-item-label="start"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-label-end"
          aria-label="Line chart with label only at end"
          :data="[{ ...chartSeriesPrimary, palette: 'emerald' }]"
          show-item-label="end"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-label-none"
          aria-label="Line chart with labels hidden"
          :data="[{ ...chartSeriesPrimary, palette: 'emerald' }]"
          show-item-label="none"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-axis-x"
          aria-label="Scaled line chart along X axis"
          :data="[{ name: 'axisX', palette: 'teal', data: chartAxisScaleData }]"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-line-axis-y"
          aria-label="Scaled horizontal line chart along Y axis"
          :data="[{ name: 'axisY', palette: 'teal', data: chartAxisScaleData }]"
          direction="y"
          direction-label="y"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-disabled"
          aria-label="Disabled line chart"
          :data="[{ ...chartSeriesPrimary, palette: 'sky', data: chartMonthlyDataA }]"
          show-item-label="start"
          disabled
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-empty-x"
          aria-label="Empty line chart X axis"
          :data="[{ name: 'emptyX', palette: 'sky', data: [] }]"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-line-empty-y"
          aria-label="Empty line chart Y axis"
          :data="[{ name: 'emptyY', palette: 'sky', data: [] }]"
          direction="y"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>
