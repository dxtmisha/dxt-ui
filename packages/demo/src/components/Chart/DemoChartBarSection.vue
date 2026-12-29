<script setup lang="ts">
import type { ChartBarStyle, ChartSeriesList } from '@dxtmisha/constructor/Chart'
import {
  chartGridLinesFull,
  chartGridLinesShort,
  chartGridLinesZero,
  chartHorizontalData,
  chartHorizontalStackedA,
  chartHorizontalStackedB,
  chartMonthlyDataA,
  chartMultiSeries,
  chartNegativeData,
  chartRangeData
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'

const barStyles: readonly ChartBarStyle[] = ['filled', 'tinted', 'gradient']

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

const barHorizontalStackedSeries: ChartSeriesList = [
  {
    name: 'directHorizontal',
    label: 'Direct',
    type: 'bar',
    palette: 'emerald',
    data: chartHorizontalStackedA
  },
  {
    name: 'partnerHorizontal',
    label: 'Partner',
    type: 'bar',
    palette: 'indigo',
    data: chartHorizontalStackedB
  }
]
</script>

<template>
  <D1Group label="Bar Chart: Fill Styles (filled, tinted, gradient), Label Color & maxSize">
    <D1Grid>
      <D1GridItem
        v-for="styleName in barStyles"
        :key="styleName"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">barStyle: {{ styleName }}</div>
          <D1Chart
            :data-testid="`demo-chart-bar-style-${styleName}`"
            type="bar"
            :aria-label="`Bar chart style ${styleName}`"
            :data="[{
              name: `bar-${styleName}`,
              label: styleName,
              type: 'bar',
              palette: 'indigo',
              data: chartMonthlyDataA,
              attrs: { barStyle: styleName }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">coloredLabel: false (neutral label color)</div>
          <D1Chart
            data-testid="demo-chart-bar-neutral-label"
            type="bar"
            aria-label="Bar chart with neutral value labels"
            :data="[{
              name: 'barNeutral',
              type: 'bar',
              palette: 'teal',
              data: chartMonthlyDataA,
              attrs: { coloredLabel: false }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">maxSize: 10 (thin bars)</div>
          <D1Chart
            data-testid="demo-chart-bar-thin"
            type="bar"
            aria-label="Thin bar chart with maxSize 10"
            :data="[{
              name: 'barThin',
              type: 'bar',
              palette: 'sky',
              data: chartMonthlyDataA,
              attrs: { maxSize: 10 }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">floating: true (inset floating bars)</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">showTrack: true + null gap + per-bar point.palette</div>
          <D1Chart
            data-testid="demo-chart-bar-track-palette"
            type="bar"
            aria-label="Bar chart with background tracks, null gap, and highlighted bar palettes"
            :min-y="0"
            :max-y="100"
            :data="[{
              name: 'barTrack',
              type: 'bar',
              palette: 'slate',
              data: [
                { x: 1, y: 45 },
                { x: 2, y: 78, palette: 'emerald' },
                { x: 3, y: null },
                { x: 4, y: 32, palette: 'rose' },
                { x: 5, y: 92, palette: 'indigo' }
              ],
              attrs: { showTrack: true }
            }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Bar Chart: Basic, Horizontal, Negative & Range ([min, max])">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">Basic monthly vertical bars</div>
          <D1Chart
            data-testid="demo-chart-bar-basic"
            type="bar"
            aria-label="Basic monthly bar chart"
            :data="barPrimarySeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">Horizontal bars (direction: y, minY: 0, maxY: 6)</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">Positive &amp; Negative values around Y=0 baseline</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">Range bars (y: [min, max] tuples)</div>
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
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Bar Chart: Multi-Series, Overlaid, Stacked (X & Y), Connectors & Disabled">
    <D1Grid>
      <D1GridItem base="12" md="8">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">Side-by-side multi-series + showLegend</div>
          <D1Chart
            data-testid="demo-chart-bar-multi"
            type="bar"
            aria-label="Side-by-side multi-series bar chart"
            :data="barMultiSeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">disabled: true</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">overlaid: true (overlapping bars without stacking)</div>
          <D1Chart
            data-testid="demo-chart-bar-overlaid"
            type="bar"
            aria-label="Overlaid bar chart"
            :data="barMultiSeries"
            :series-attrs="{ overlaid: true }"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">stackedX + overlaid: true (vertical cumulative stack)</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">direction: y + stackedY + overlaid (horizontal cumulative stack)</div>
          <D1Chart
            data-testid="demo-chart-bar-stacked-y"
            type="bar"
            direction="y"
            aria-label="Horizontal stacked bar chart along Y axis"
            :data="barHorizontalStackedSeries"
            stacked-y
            :series-attrs="{ overlaid: true }"
            :min-y="0"
            :max-y="5"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">stackedX + overlaid + showConnectors (connector ribbons)</div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-bar__caption">groupTooltip: false (per-bar SVG hit-testing)</div>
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
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-bar {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
