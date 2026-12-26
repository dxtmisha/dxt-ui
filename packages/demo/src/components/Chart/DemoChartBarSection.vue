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
  <D1Group label="Bar Chart: Basic, Horizontal, Negative, Range, Parry & Variants">
    <D1Grid>
      <D1GridItem base="12" md="8">
        <D1Chart
          data-testid="demo-chart-bar-basic"
          type="bar"
          aria-label="Basic monthly bar chart"
          :data="barPrimarySeries"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-bar-horizontal"
          type="bar"
          direction="y"
          aria-label="Horizontal bar chart along Y axis"
          :data="[{ name: 'barY', type: 'bar', palette: 'sky', data: chartHorizontalData }]"
          :max-value-y="6"
          :min-value-y="0"
          :padding-y="2"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-negative"
          type="bar"
          aria-label="Bar chart with negative values"
          :data="[{ name: 'barNegative', type: 'bar', palette: 'rose', data: chartNegativeData }]"
          :grid-line="chartGridLinesZero"
          :padding-x="12"
          :line-y="0"
          :line-x="0"
          :group-tooltip="false"
          :direction-line-lower="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-range"
          type="bar"
          aria-label="Bar chart with min and max ranges"
          :data="[{ name: 'barRange', type: 'bar', palette: 'violet', data: chartRangeData }]"
          :grid-line="chartGridLinesZero"
          :padding-x="12"
          :line-y="0"
          :line-x="0"
          :group-tooltip="false"
          :direction-line-lower="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-parry"
          type="bar"
          aria-label="Parry inset bar chart"
          :data="[{
            name: 'barParry',
            type: 'bar',
            palette: 'teal',
            data: chartMonthlyDataA,
            attrs: { parry: true }
          }]"
          :group-tooltip="false"
          :direction-line-lower="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-bar-onsubtle"
          type="bar"
          aria-label="Subtle variant bar chart"
          :data="[{
            name: 'barSubtle',
            type: 'bar',
            palette: 'indigo',
            data: chartMonthlyDataA,
            attrs: { variant: 'onsubtle' }
          }]"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Bar Chart: Multi-Series, Grouped, Sum, Stacked Ribbons & Disabled">
    <D1Grid>
      <D1GridItem base="12" md="8">
        <D1Chart
          data-testid="demo-chart-bar-multi"
          type="bar"
          aria-label="Side-by-side multi-series bar chart"
          :data="barMultiSeries"
          :grid-line="chartGridLinesFull"
          :line-x="0"
          legend
        />
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <D1Chart
          data-testid="demo-chart-bar-disabled"
          type="bar"
          aria-label="Disabled bar chart"
          :data="barMultiSeries"
          :grid-line="chartGridLinesShort"
          :padding-x="12"
          :line-x="0"
          :group-tooltip="false"
          disabled
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-grouped"
          type="bar"
          aria-label="Overlaid grouped bar chart"
          :data="barMultiSeries"
          :item-attrs="{ groupBar: true }"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-sum"
          type="bar"
          aria-label="Cumulative summed bar chart"
          :data="barMultiSeries"
          is-sum-x
          :item-attrs="{ groupBar: true }"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-ungrouped-tooltip"
          type="bar"
          aria-label="Ungrouped SVG bar tooltip hit-testing"
          :data="barMultiSeries"
          :grid-line="chartGridLinesShort"
          :padding-x="12"
          :line-x="0"
          :group-tooltip="false"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-bar-stacked"
          type="bar"
          aria-label="Stacked bar chart with connector ribbons"
          :data="barMultiSeries"
          is-sum-x
          :item-attrs="{ groupBar: true, isStacked: true }"
          show-item-label="none"
          :grid-line="chartGridLinesFull"
          :line-x="0"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>
