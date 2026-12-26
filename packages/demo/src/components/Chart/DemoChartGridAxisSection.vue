<script setup lang="ts">
import type { ChartSeriesList } from '@dxtmisha/constructor/Chart'
import {
  chartGridLinesFull,
  chartMonthlyDataA,
  chartMonthlyDataC,
  chartReferenceLineData
} from '../../media/chart/chartDemoData'

const subtleLineSeries: ChartSeriesList = [
  {
    name: 'subtleLine',
    label: 'Trend',
    palette: 'violet',
    data: chartMonthlyDataA,
    attrs: {
      variant: 'subtle'
    }
  }
]

const mixedSeries: ChartSeriesList = [
  {
    name: 'volume',
    label: 'Volume',
    type: 'bar',
    palette: 'sky',
    data: chartMonthlyDataC.map(point => ({ x: point.x, y: Number(point.y) / 2 }))
  },
  {
    name: 'revenue',
    label: 'Revenue',
    type: 'line',
    palette: 'emerald',
    data: chartMonthlyDataA
  },
  {
    name: 'targets',
    label: 'Targets',
    type: 'reference',
    palette: 'amber',
    data: chartReferenceLineData
  }
]
</script>

<template>
  <D1Group label="Grid Lines & Direction Controls">
    <D1Chart
      data-testid="demo-chart-grid-custom"
      aria-label="Chart with custom monthly grid lines and secondary years"
      :data="subtleLineSeries"
      :grid-lines="chartGridLinesFull"
      :tick-count-x="0"
    />
    <D1Grid>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-grid-count"
          aria-label="Chart with 12 auto-generated X grid lines"
          :data="subtleLineSeries"
          :tick-count-x="12"
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-grid-dashed"
          aria-label="Chart with dashed grid lines"
          :data="subtleLineSeries"
          grid-line-style="dashed"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-grid-x"
          aria-label="Grid lines on X axis only"
          :data="subtleLineSeries"
          grid-visibility="x"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-grid-y"
          aria-label="Grid lines on Y axis only"
          :data="subtleLineSeries"
          grid-visibility="y"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-grid-none"
          aria-label="Grid lines hidden with bottom baseline"
          :data="subtleLineSeries"
          grid-visibility="none"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-grid-no-baseline"
          aria-label="Grid lines and bottom baseline hidden"
          :data="subtleLineSeries"
          grid-visibility="none"
          :show-baseline="false"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Axis Labels, Tooltip Toggle & Mixed Series with Reference Lines">
    <D1Grid>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-label-x"
          aria-label="Axis labels on X axis only"
          :data="subtleLineSeries"
          axis-visibility="x"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-label-y"
          aria-label="Axis labels on Y axis only"
          :data="subtleLineSeries"
          axis-visibility="y"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-label-none"
          aria-label="All axis labels hidden"
          :data="subtleLineSeries"
          axis-visibility="none"
        />
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <D1Chart
          data-testid="demo-chart-no-tooltip"
          aria-label="Chart with tooltip disabled"
          :data="subtleLineSeries"
          :show-tooltip="false"
        />
      </D1GridItem>
    </D1Grid>
    <D1Grid>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-mixed-reference-lines"
          aria-label="Mixed bar, line, and labeled reference line chart"
          :data="mixedSeries"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
          show-legend
        />
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <D1Chart
          data-testid="demo-chart-reference-lines-hidden-label"
          aria-label="Mixed chart with reference line labels hidden"
          :data="[
            mixedSeries[1],
            { ...mixedSeries[2], attrs: { showLabel: false } }
          ]"
          :grid-lines="chartGridLinesFull"
          :tick-count-x="0"
        />
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>
