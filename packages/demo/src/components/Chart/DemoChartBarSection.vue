<script setup lang="ts">
import type { ChartSeriesList } from '@dxtmisha/constructor/Chart'
import {
  chartGridLinesFull,
  chartGridLinesShort,
  chartGridLinesZero,
  chartHorizontalData,
  chartMonthlyDataA,
  chartMultiSeries,
  chartNegativeData,
  chartRangeData
} from '../../media/chart/chartDemoData'

const barPrimarySeries: ChartSeriesList = [
  {
    name: 'barPrimary',
    label: 'Primary Bar',
    type: 'bar',
    palette: 'emerald',
    data: chartMonthlyDataA
  }
]

const barMultiSeries: ChartSeriesList = chartMultiSeries.map(series => ({
  ...series,
  type: 'bar'
}))
</script>

<template>
  <D1Group label="Bar Chart: Basic, Horizontal, Negative, Range, Floating & Variants">
    <D1Grid>
      <D1GridItem base="12" md="8">
        <D1Chart
          data-testid="demo-chart-bar-basic"
          type="bar"
          aria-label="Basic monthly bar chart"
          :data="barPrimarySeries"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-bar-horizontal"
          type="bar"
          direction="y"
          aria-label="Horizontal bar chart along Y axis"
          :data="[{ name: 'barY', type: 'bar', palette: 'sky', data: chartHorizontalData }]"
          :max-y="6"
          :min-y="0"
          :padding-y="2"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-negative"
          type="bar"
          aria-label="Bar chart with negative values"
          :data="[{ name: 'barNegative', type: 'bar', palette: 'rose', data: chartNegativeData }]"
          :grid-lines="chartGridLinesZero"
          :padding-x="12"
          :tick-count-y="0"
          :tick-count-x="0"
          :group-tooltip="false"
          :show-baseline="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-range"
          type="bar"
          aria-label="Bar chart with min and max ranges"
          :data="[{ name: 'barRange', type: 'bar', palette: 'violet', data: chartRangeData }]"
          :grid-lines="chartGridLinesZero"
          :padding-x="12"
          :tick-count-y="0"
          :tick-count-x="0"
          :group-tooltip="false"
          :show-baseline="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-floating"
          type="bar"
          aria-label="Floating inset bar chart"
          :data="[{
            name: 'barFloating',
            type: 'bar',
            palette: 'teal',
            data: chartMonthlyDataA,
            attrs: { floating: true }
          }]"
          :group-tooltip="false"
          :show-baseline="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-subtle"
          type="bar"
          aria-label="Subtle variant bar chart"
          :data="[{
            name: 'barSubtle',
            type: 'bar',
            palette: 'indigo',
            data: chartMonthlyDataA,
            attrs: { variant: 'subtle' }
          }]"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Bar Chart: Multi-Series, Overlaid, Stacked, Connectors & Disabled">
    <D1Grid>
      <D1GridItem base="12" md="8">
        <D1Chart
          data-testid="demo-chart-bar-multi"
          type="bar"
          aria-label="Side-by-side multi-series bar chart"
          :data="barMultiSeries"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
          show-legend
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-bar-disabled"
          type="bar"
          aria-label="Disabled bar chart"
          :data="barMultiSeries"
          :grid-lines="chartGridLinesShort"
          :padding-x="12"
          :tick-count-x="0"
          :group-tooltip="false"
          disabled
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-overlaid"
          type="bar"
          aria-label="Overlaid bar chart"
          :data="barMultiSeries"
          :series-attrs="{ overlaid: true }"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-stacked"
          type="bar"
          aria-label="Cumulative stacked bar chart"
          :data="barMultiSeries"
          stacked-x
          :series-attrs="{ overlaid: true }"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-ungrouped-tooltip"
          type="bar"
          aria-label="Ungrouped SVG bar tooltip hit-testing"
          :data="barMultiSeries"
          :grid-lines="chartGridLinesShort"
          :padding-x="12"
          :tick-count-x="0"
          :group-tooltip="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-connectors"
          type="bar"
          aria-label="Stacked bar chart with connector ribbons"
          :data="barMultiSeries"
          stacked-x
          :series-attrs="{ overlaid: true, showConnectors: true }"
          label-visibility="none"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>
