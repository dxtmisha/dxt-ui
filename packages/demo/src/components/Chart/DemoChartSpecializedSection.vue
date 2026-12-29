<script setup lang="ts">
import type {
  ChartGridLineList,
  ChartSeriesList
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../DemoBox.vue'

const rangeGridLines: ChartGridLineList = [
  { name: 'm1', x: 0, label: 'Jan' },
  { name: 'm2', x: 1, label: 'Feb' },
  { name: 'm3', x: 2, label: 'Mar' },
  { name: 'm4', x: 3, label: 'Apr' },
  { name: 'm5', x: 4, label: 'May' },
  { name: 'm6', x: 5, label: 'Jun' }
]

const rangeAndLineSeries: ChartSeriesList = [
  {
    name: 'forecastBand',
    label: 'P10–P90 Confidence Band',
    type: 'range',
    palette: 'indigo',
    data: [
      { x: 0, y: [24, 48] },
      { x: 1, y: [32, 62] },
      { x: 2, y: [28, 58] },
      { x: 3, y: [42, 78] },
      { x: 4, y: [50, 88] },
      { x: 5, y: [56, 95] }
    ],
    attrs: {
      areaStyle: 'tinted',
      showBoundaries: true,
      lineStyle: 'dashed'
    }
  },
  {
    name: 'forecastMedian',
    label: 'Median Forecast',
    type: 'line',
    palette: 'indigo',
    data: [
      { x: 0, y: 36 },
      { x: 1, y: 47 },
      { x: 2, y: 44 },
      { x: 3, y: 60 },
      { x: 4, y: 70 },
      { x: 5, y: 76 }
    ],
    attrs: {
      areaStyle: 'none'
    }
  }
]

const heatmapGridLines: ChartGridLineList = [
  { name: 'd0', x: 0, label: 'Mon' },
  { name: 'd1', x: 1, label: 'Tue' },
  { name: 'd2', x: 2, label: 'Wed' },
  { name: 'd3', x: 3, label: 'Thu' },
  { name: 'd4', x: 4, label: 'Fri' },
  { name: 's0', y: 0, label: 'Morning' },
  { name: 's1', y: 1, label: 'Midday' },
  { name: 's2', y: 2, label: 'Evening' }
]

const heatmapSeries: ChartSeriesList = [
  {
    name: 'activityMatrix',
    label: 'Active Sessions',
    type: 'heatmap',
    palette: 'teal',
    data: [
      { x: 0, y: 0, value: 18 },
      { x: 1, y: 0, value: 34 },
      { x: 2, y: 0, value: 52 },
      { x: 3, y: 0, value: 44 },
      { x: 4, y: 0, value: 26 },
      { x: 0, y: 1, value: 64 },
      { x: 1, y: 1, value: 82 },
      { x: 2, y: 1, value: 96 },
      { x: 3, y: 1, value: 88 },
      { x: 4, y: 1, value: 70 },
      { x: 0, y: 2, value: 28 },
      { x: 1, y: 2, value: 46 },
      { x: 2, y: 2, value: 60 },
      { x: 3, y: 2, value: 54 },
      { x: 4, y: 2, value: 91, palette: 'amber' }
    ],
    attrs: {
      cellGap: 4,
      cellRadius: 6
    }
  }
]

const lollipopGridLines: ChartGridLineList = [
  { name: 'c0', x: 0, label: 'API' },
  { name: 'c1', x: 1, label: 'Web' },
  { name: 'c2', x: 2, label: 'iOS' },
  { name: 'c3', x: 3, label: 'Android' },
  { name: 'c4', x: 4, label: 'CLI' }
]

const lollipopSeries: ChartSeriesList = [
  {
    name: 'conversionDelta',
    label: 'Before → After (%)',
    type: 'lollipop',
    palette: 'emerald',
    data: [
      { x: 0, y: [24, 68] },
      { x: 1, y: [38, 84] },
      { x: 2, y: [30, 74] },
      { x: 3, y: [18, 56], palette: 'indigo' },
      { x: 4, y: [45, 92] }
    ],
    attrs: {
      pointSize: 12,
      stemWidth: 2.5
    }
  }
]

const candlestickGridLines: ChartGridLineList = [
  { name: 't0', x: 0, label: 'Mon' },
  { name: 't1', x: 1, label: 'Tue' },
  { name: 't2', x: 2, label: 'Wed' },
  { name: 't3', x: 3, label: 'Thu' },
  { name: 't4', x: 4, label: 'Fri' },
  { name: 't5', x: 5, label: 'Sat' }
]

const candlestickData = [
  { x: 0, open: 102, high: 118, low: 98, close: 114 },
  { x: 1, open: 114, high: 122, low: 104, close: 106 },
  { x: 2, open: 106, high: 112, low: 100, close: 106 },
  { x: 3, open: 106, high: 128, low: 103, close: 125 },
  { x: 4, open: 125, high: 132, low: 114, close: 118 },
  { x: 5, open: 118, high: 138, low: 116, close: 135 }
]

const boxplotGridLines: ChartGridLineList = [
  { name: 'b0', x: 0, label: 'Auth' },
  { name: 'b1', x: 1, label: 'Search' },
  { name: 'b2', x: 2, label: 'Checkout' },
  { name: 'b3', x: 3, label: 'Reports' }
]

const boxplotSeries: ChartSeriesList = [
  {
    name: 'latencyDistribution',
    label: 'Response Latency (ms)',
    type: 'boxplot',
    palette: 'purple',
    data: [
      { x: 0, min: 14, q1: 26, median: 38, q3: 52, max: 68, outliers: [88] },
      { x: 1, min: 22, q1: 38, median: 54, q3: 72, max: 90, outliers: [112] },
      { x: 2, min: 18, q1: 30, median: 44, q3: 58, max: 76 },
      { x: 3, min: 32, q1: 48, median: 66, q3: 84, max: 104, outliers: [12, 122] }
    ],
    attrs: {
      boxStyle: 'tinted',
      showOutliers: true
    }
  }
]

const waterfallGridLines: ChartGridLineList = [
  { name: 'w0', x: 0, label: 'Revenue' },
  { name: 'w1', x: 1, label: 'Upsell' },
  { name: 'w2', x: 2, label: 'COGS' },
  { name: 'w3', x: 3, label: 'Marketing' },
  { name: 'w4', x: 4, label: 'R&D' },
  { name: 'w5', x: 5, label: 'Net Profit' }
]

const waterfallSeries: ChartSeriesList = [
  {
    name: 'pnlWaterfall',
    label: 'Quarterly P&L ($K)',
    type: 'waterfall',
    palette: 'indigo',
    data: [
      { x: 0, y: 180 },
      { x: 1, y: 65 },
      { x: 2, y: -70 },
      { x: 3, y: -45 },
      { x: 4, y: -35 },
      { x: 5, isTotal: true }
    ],
    attrs: {
      showConnectors: true,
      barStyle: 'filled'
    }
  }
]
</script>

<template>
  <D1Group label="Specialized Series: Range Band, Heatmap Matrix & Lollipop / Dumbbell">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesRange + ChartSeriesLine (Confidence Band + Median)</div>
          <D1Chart
            data-testid="demo-chart-range"
            aria-label="Forecast confidence band with median line"
            :grid-lines="rangeGridLines"
            :min-y="0"
            :max-y="100"
            :data="rangeAndLineSeries"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesHeatmap (2D Intensity Matrix + per-cell highlight)</div>
          <D1Chart
            data-testid="demo-chart-heatmap"
            type="heatmap"
            aria-label="Weekly activity intensity heatmap"
            :grid-lines="heatmapGridLines"
            :min-x="-0.5"
            :max-x="4.5"
            :min-y="-0.5"
            :max-y="2.5"
            label-visibility="all"
            :data="heatmapSeries"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesLollipop (Dumbbell before → after ranges)</div>
          <D1Chart
            data-testid="demo-chart-lollipop-dumbbell"
            type="lollipop"
            aria-label="Dumbbell comparison chart"
            :grid-lines="lollipopGridLines"
            :min-y="0"
            :max-y="100"
            label-visibility="all"
            :data="lollipopSeries"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesLollipop (Scalar Lollipop, direction: y)</div>
          <D1Chart
            data-testid="demo-chart-lollipop-horizontal"
            type="lollipop"
            direction="y"
            aria-label="Horizontal lollipop ranking chart"
            :min-x="0"
            :max-x="100"
            :min-y="-0.4"
            :max-y="3.4"
            label-visibility="all"
            :grid-lines="[
              { name: 'l0', y: 0, label: 'Search' },
              { name: 'l1', y: 1, label: 'Direct' },
              { name: 'l2', y: 2, label: 'Email' },
              { name: 'l3', y: 3, label: 'Partner' }
            ]"
            :data="[{
              name: 'channels',
              type: 'lollipop',
              palette: 'teal',
              data: [
                { x: 84, y: 0 },
                { x: 62, y: 1 },
                { x: 48, y: 2 },
                { x: 75, y: 3, palette: 'amber' }
              ]
            }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Financial & Statistical Series: Candlestick (OHLC), Boxplot & Waterfall">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesCandlestick (OHLC filled — bullish, bearish & doji)</div>
          <D1Chart
            data-testid="demo-chart-candlestick-filled"
            type="candlestick"
            aria-label="OHLC filled candlestick chart"
            :grid-lines="candlestickGridLines"
            :min-y="90"
            :max-y="145"
            :data="[{
              name: 'stockFilled',
              label: 'ACME (Filled)',
              type: 'candlestick',
              data: candlestickData,
              attrs: { candleStyle: 'filled' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesCandlestick (OHLC hollow bullish candles)</div>
          <D1Chart
            data-testid="demo-chart-candlestick-hollow"
            type="candlestick"
            aria-label="OHLC hollow candlestick chart"
            :grid-lines="candlestickGridLines"
            :min-y="90"
            :max-y="145"
            :data="[{
              name: 'stockHollow',
              label: 'ACME (Hollow)',
              type: 'candlestick',
              data: candlestickData,
              attrs: { candleStyle: 'hollow' }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesBoxplot (Quartiles + Median + Outliers)</div>
          <D1Chart
            data-testid="demo-chart-boxplot"
            type="boxplot"
            aria-label="Service latency boxplot chart"
            :grid-lines="boxplotGridLines"
            :min-y="0"
            :max-y="130"
            :data="boxplotSeries"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-specialized__caption">ChartSeriesWaterfall (P&L Cascade + Connectors + Total)</div>
          <D1Chart
            data-testid="demo-chart-waterfall"
            type="waterfall"
            aria-label="Quarterly profit and loss waterfall chart"
            :grid-lines="waterfallGridLines"
            :min-y="0"
            :max-y="260"
            label-visibility="all"
            :data="waterfallSeries"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-specialized {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
