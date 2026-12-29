<script setup lang="ts">
import type {
  ChartAreaStyle,
  ChartLineCurve,
  ChartLineSize,
  ChartLineStyle,
  ChartSeriesList,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'
import {
  chartAxisScaleData,
  chartGridLinesFull,
  chartMonthlyDataA,
  chartMultiSeries,
  chartSeriesPrimary
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'

const areaStyles: readonly ChartAreaStyle[] = ['gradient', 'soft', 'tinted', 'filled', 'none']
const lineCurves: readonly ChartLineCurve[] = ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter']
const lineStyles: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const lineSizes: readonly ChartLineSize[] = ['sm', 'md', 'lg', 'xl']
const visibilityModes: readonly ChartVisibilityMode[] = ['all', 'edge', 'start', 'end', 'none']

const multiLineOverlaySeries: ChartSeriesList = [
  {
    ...chartMultiSeries[0],
    label: 'Refunds',
    attrs: {
      areaStyle: 'none',
      lineStyle: 'dashed',
      labelVisibility: 'none'
    }
  },
  {
    ...chartMultiSeries[1],
    label: 'Orders',
    attrs: {
      areaStyle: 'soft',
      mutedStroke: true
    }
  },
  {
    ...chartMultiSeries[2],
    label: 'Revenue',
    attrs: {
      areaStyle: 'gradient'
    }
  }
]
</script>

<template>
  <D1Group label="Line Chart: Multi-Series, Grouped vs Ungrouped Tooltip & Legend">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Grouped tooltip (default) + showLegend</div>
          <D1Chart
            data-testid="demo-chart-line-overlay-grouped"
            aria-label="Multi-series line chart with grouped tooltip and legend"
            :data="multiLineOverlaySeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Ungrouped tooltip (groupTooltip: false)</div>
          <D1Chart
            data-testid="demo-chart-line-overlay-ungrouped"
            aria-label="Multi-series line chart with ungrouped tooltip"
            :data="multiLineOverlaySeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            :group-tooltip="false"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Area Styles (gradient, soft, tinted, filled, none)">
    <D1Grid>
      <D1GridItem
        v-for="area in areaStyles"
        :key="area"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">areaStyle: {{ area }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-area-${area}`"
            :aria-label="`Line chart areaStyle ${area}`"
            :data="[{ ...chartSeriesPrimary, attrs: { areaStyle: area } }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">showLine: false + areaStyle: tinted (Area-only)</div>
          <D1Chart
            data-testid="demo-chart-line-area-only"
            aria-label="Area-only line chart with stroke hidden"
            :data="[{ ...chartSeriesPrimary, palette: 'teal', attrs: { showLine: false, areaStyle: 'tinted' } }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Curve Modes (smooth, linear, step, stepBefore, stepAfter)">
    <D1Grid>
      <D1GridItem
        v-for="curveMode in lineCurves"
        :key="curveMode"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">curve: {{ curveMode }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-curve-${curveMode}`"
            :aria-label="`Line chart curve ${curveMode}`"
            :data="[{ ...chartSeriesPrimary, palette: 'indigo', attrs: { curve: curveMode, areaStyle: 'soft' } }]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Stroke Styles, Sizes, Muted Stroke & Palette Gradient">
    <D1Grid>
      <D1GridItem
        v-for="styleName in lineStyles"
        :key="styleName"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">lineStyle: {{ styleName }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-style-${styleName}`"
            :aria-label="`Line chart lineStyle ${styleName}`"
            :data="[{ ...chartSeriesPrimary, palette: 'violet', attrs: { lineStyle: styleName, areaStyle: 'none' } }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="sizeName in lineSizes"
        :key="sizeName"
        base="12"
        md="3"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">lineSize: {{ sizeName }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-size-${sizeName}`"
            :aria-label="`Line chart stroke size ${sizeName}`"
            :data="[{ ...chartSeriesPrimary, palette: 'blue', attrs: { lineSize: sizeName, areaStyle: 'none' } }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">paletteGradient: ['sky', 'rose'] + lineSize: xl</div>
          <D1Chart
            data-testid="demo-chart-line-gradient"
            aria-label="Palette gradient line chart"
            :data="[{
              ...chartSeriesPrimary,
              palette: 'rose',
              attrs: {
                lineSize: 'xl',
                paletteGradient: ['sky', 'rose'],
                areaStyle: 'none',
                pointVisibility: 'none'
              }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">mutedStroke: true + areaStyle: soft</div>
          <D1Chart
            data-testid="demo-chart-line-muted-stroke"
            aria-label="Muted opacity line chart"
            :data="[{ ...chartSeriesPrimary, palette: 'teal', attrs: { mutedStroke: true, areaStyle: 'soft' } }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">null gaps (connectNulls: false) + point.palette</div>
          <D1Chart
            data-testid="demo-chart-line-null-gaps"
            aria-label="Line chart with null gaps and per-point palettes"
            :data="[{
              name: 'gapsBreak',
              palette: 'indigo',
              data: [
                { x: 1, y: 24, palette: 'emerald' },
                { x: 2, y: 68 },
                { x: 3, y: null },
                { x: 4, y: 42 },
                { x: 5, y: 88, palette: 'rose' }
              ],
              attrs: { areaStyle: 'soft', connectNulls: false }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">null gaps bridged (connectNulls: true)</div>
          <D1Chart
            data-testid="demo-chart-line-connect-nulls"
            aria-label="Line chart bridging null gaps"
            :data="[{
              name: 'gapsBridge',
              palette: 'teal',
              data: [
                { x: 1, y: 24 },
                { x: 2, y: 68 },
                { x: 3, y: null },
                { x: 4, y: 42 },
                { x: 5, y: 88 }
              ],
              attrs: { areaStyle: 'soft', connectNulls: true }
            }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Stacked Area (stackedX + multi-line)</div>
          <D1Chart
            data-testid="demo-chart-line-stacked-area"
            aria-label="Stacked area line chart"
            stacked-x
            show-legend
            :data="[
              {
                name: 'organicArea',
                label: 'Organic',
                type: 'line',
                palette: 'teal',
                data: [{ x: 1, y: 30 }, { x: 2, y: 42 }, { x: 3, y: 38 }, { x: 4, y: 55 }],
                attrs: { areaStyle: 'tinted' }
              },
              {
                name: 'paidArea',
                label: 'Paid',
                type: 'line',
                palette: 'indigo',
                data: [{ x: 1, y: 20 }, { x: 2, y: 28 }, { x: 3, y: 34 }, { x: 4, y: 25 }],
                attrs: { areaStyle: 'tinted' }
              }
            ]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Point & Label Visibility (all, edge, start, end, none)">
    <D1Grid>
      <D1GridItem
        v-for="mode in visibilityModes"
        :key="`point-${mode}`"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">pointVisibility: {{ mode }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-point-${mode}`"
            :aria-label="`Line chart with pointVisibility ${mode}`"
            :data="[{ ...chartSeriesPrimary, palette: 'teal', attrs: { areaStyle: 'none' } }]"
            :point-visibility="mode"
            label-visibility="none"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="mode in visibilityModes"
        :key="`label-${mode}`"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">labelVisibility: {{ mode }}</div>
          <D1Chart
            :data-testid="`demo-chart-line-label-${mode}`"
            :aria-label="`Line chart with labelVisibility ${mode}`"
            :data="[{ ...chartSeriesPrimary, palette: 'emerald', attrs: { areaStyle: 'none' } }]"
            :label-visibility="mode"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Line Chart: Horizontal (direction='y'), Disabled & Empty Placeholders">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Scaled line along X axis (direction: x)</div>
          <D1Chart
            data-testid="demo-chart-line-axis-x"
            aria-label="Scaled line chart along X axis"
            :data="[{ name: 'axisX', palette: 'teal', data: chartAxisScaleData }]"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Horizontal line along Y axis (direction: y)</div>
          <D1Chart
            data-testid="demo-chart-line-axis-y"
            aria-label="Scaled horizontal line chart along Y axis"
            :data="[{ name: 'axisY', palette: 'teal', data: chartAxisScaleData }]"
            direction="y"
            axis-visibility="y"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">disabled: true</div>
          <D1Chart
            data-testid="demo-chart-line-disabled"
            aria-label="Disabled line chart"
            :data="[{ ...chartSeriesPrimary, palette: 'sky', data: chartMonthlyDataA }]"
            label-visibility="start"
            disabled
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Empty X line (emptyHeight: 40, emptyInset: 24)</div>
          <D1Chart
            data-testid="demo-chart-line-empty-x"
            aria-label="Empty line chart X axis"
            :data="[{ name: 'emptyX', palette: 'sky', data: [], attrs: { emptyHeight: 40, emptyInset: 24 } }]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-line__caption">Empty Y line (direction: y)</div>
          <D1Chart
            data-testid="demo-chart-line-empty-y"
            aria-label="Empty line chart Y axis"
            :data="[{ name: 'emptyY', palette: 'sky', data: [] }]"
            direction="y"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-line {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }
}
</style>
