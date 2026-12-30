<script setup lang="ts">
import { ref } from 'vue'
import type {
  ChartLineStyle,
  ChartSeriesList,
  ChartSeriesType,
  ChartVisibilityAxis
} from '@dxtmisha/constructor/Chart'
import {
  chartCompactData,
  chartFractionalData,
  chartGridLinesFull,
  chartGridLinesPartial,
  chartMonthlyDataA,
  chartMonthlyDataC,
  chartReferenceLineData,
  chartScatterClusterA,
  chartVerticalReferenceLineData
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'

const gridVisibilities: readonly ChartVisibilityAxis[] = ['all', 'x', 'y', 'none']
const lineStyles: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const tickRoundingValues: readonly number[] = [0, 0.1, 1, 10]
const rawTypes: readonly ChartSeriesType[] = ['line', 'bar', 'scatter', 'reference']
const chartSizes: readonly ('sm' | 'md' | 'lg')[] = ['sm', 'md', 'lg']
const autoContainerHeights: readonly number[] = [160, 240, 340]
const autoContainerHeight = ref<number>(220)

const subtleLineSeries: ChartSeriesList = [
  {
    name: 'subtleLine',
    label: 'Trend',
    palette: 'violet',
    data: chartMonthlyDataA,
    attrs: {
      areaStyle: 'soft'
    }
  }
]

const mixedAllFourSeries: ChartSeriesList = [
  {
    name: 'volume',
    label: 'Volume (Bar)',
    type: 'bar',
    palette: 'sky',
    data: chartMonthlyDataC.map(point => ({ x: point.x, y: Number(point.y) / 2 })),
    attrs: { barStyle: 'tinted' }
  },
  {
    name: 'revenue',
    label: 'Revenue (Line)',
    type: 'line',
    palette: 'emerald',
    data: chartMonthlyDataA,
    attrs: { areaStyle: 'none', lineSize: 'lg' }
  },
  {
    name: 'milestones',
    label: 'Milestones (Scatter)',
    type: 'scatter',
    palette: 'violet',
    data: [
      { x: 2, y: 13450, size: 16 },
      { x: 5, y: 13245, size: 28 },
      { x: 7, y: 14890, size: 42 },
      { x: 12, y: 15432, size: 36 }
    ],
    attrs: { shape: 'diamond', pointStyle: 'tinted' }
  },
  {
    name: 'targets',
    label: 'Targets (Reference)',
    type: 'reference',
    palette: 'amber',
    data: chartReferenceLineData
  }
]
</script>

<template>
  <D1Group label="Chart Sizes (sm, md, lg) & Auto Parent Fill (auto)">
    <D1Grid>
      <D1GridItem
        v-for="sizeName in chartSizes"
        :key="`chart-size-${sizeName}`"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">size: {{ sizeName }}</div>
          <D1Chart
            :data-testid="`demo-chart-size-${sizeName}`"
            :aria-label="`Chart with size ${sizeName}`"
            :size="sizeName"
            :data="subtleLineSeries"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12">
        <DemoBox>
          <div class="demo-chart-grid-axis__autoHeader">
            <div class="d1-font--labelSmall demo-chart-grid-axis__caption">
              auto: true (position: absolute; inset: 0 — adapts to parent width &amp; height: {{ autoContainerHeight }}px)
            </div>
            <div class="demo-chart-grid-axis__controls">
              <D1Button
                v-for="targetHeight in autoContainerHeights"
                :key="`auto-height-${targetHeight}`"
                size="sm"
                :outline="autoContainerHeight !== targetHeight"
                @click="autoContainerHeight = targetHeight"
              >
                {{ targetHeight }}px
              </D1Button>
            </div>
          </div>
          <div
            class="demo-chart-grid-axis__autoFrame"
            :style="{ height: `${autoContainerHeight}px` }"
          >
            <D1Chart
              data-testid="demo-chart-size-auto"
              aria-label="Chart adapting to parent container via auto prop"
              auto
              show-legend
              :data="subtleLineSeries"
            />
          </div>
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Grid Lines: Visibility, Stroke Styles, Baseline & Custom gridLines">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Custom monthly gridLines (labelSecondary + labelShort)</div>
          <D1Chart
            data-testid="demo-chart-grid-custom"
            aria-label="Chart with custom monthly grid lines and secondary years"
            :data="subtleLineSeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Partial gridLines (line: false / showLabel: false flags)</div>
          <D1Chart
            data-testid="demo-chart-grid-partial"
            aria-label="Chart with selective grid line and label flags"
            :data="[{ name: 'partial', palette: 'teal', data: chartCompactData }]"
            :grid-lines="chartGridLinesPartial"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="styleName in lineStyles"
        :key="`grid-style-${styleName}`"
        base="12"
        md="4"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">gridLineStyle: {{ styleName }}</div>
          <D1Chart
            :data-testid="`demo-chart-grid-${styleName}`"
            :aria-label="`Chart with ${styleName} grid lines`"
            :data="subtleLineSeries"
            :grid-line-style="styleName"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="visibility in gridVisibilities"
        :key="`grid-vis-${visibility}`"
        base="12"
        md="3"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">gridVisibility: {{ visibility }}</div>
          <D1Chart
            :data-testid="`demo-chart-grid-${visibility}`"
            :aria-label="`Grid visibility ${visibility}`"
            :data="subtleLineSeries"
            :grid-visibility="visibility"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">gridVisibility: none + showBaseline: false</div>
          <D1Chart
            data-testid="demo-chart-grid-no-baseline"
            aria-label="Grid lines and bottom baseline hidden"
            :data="subtleLineSeries"
            grid-visibility="none"
            :show-baseline="false"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">tickCountX: 12, tickCountY: 6</div>
          <D1Chart
            data-testid="demo-chart-grid-count"
            aria-label="Chart with 12 X ticks and 6 Y ticks"
            :data="subtleLineSeries"
            :tick-count-x="12"
            :tick-count-y="6"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Axis Visibility, Bounds, Tick Rounding, Padding, Width/Height & Resolution">
    <D1Grid>
      <D1GridItem base="12" md="3">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">axisVisibility: x</div>
          <D1Chart
            data-testid="demo-chart-label-x"
            aria-label="Axis labels on X axis only"
            :data="subtleLineSeries"
            axis-visibility="x"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">axisVisibility: y</div>
          <D1Chart
            data-testid="demo-chart-label-y"
            aria-label="Axis labels on Y axis only"
            :data="subtleLineSeries"
            axis-visibility="y"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">axisVisibility: none</div>
          <D1Chart
            data-testid="demo-chart-label-none"
            aria-label="All axis labels hidden"
            :data="subtleLineSeries"
            axis-visibility="none"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">showTooltip: false</div>
          <D1Chart
            data-testid="demo-chart-no-tooltip"
            aria-label="Chart with tooltip disabled"
            :data="subtleLineSeries"
            :show-tooltip="false"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem
        v-for="rounding in tickRoundingValues"
        :key="`rounding-${rounding}`"
        base="12"
        md="3"
      >
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">tickRounding: {{ rounding }}</div>
          <D1Chart
            :data-testid="`demo-chart-rounding-${rounding}`"
            :aria-label="`Chart with tickRounding ${rounding}`"
            :data="[{ name: `round-${rounding}`, palette: 'blue', data: chartFractionalData }]"
            :tick-count-y="4"
            :tick-rounding="rounding"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Explicit bounds (minX: 0, maxX: 15, minY: 0, maxY: 20000)</div>
          <D1Chart
            data-testid="demo-chart-explicit-bounds"
            aria-label="Chart with explicit axis bounds"
            :data="subtleLineSeries"
            :min-x="0"
            :max-x="15"
            :min-y="0"
            :max-y="20000"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Custom padding (paddingX: 14, paddingY: 8, paddingTop: 14)</div>
          <D1Chart
            data-testid="demo-chart-custom-padding"
            aria-label="Chart with custom padding percentages"
            :data="subtleLineSeries"
            :padding-x="14"
            :padding-y="8"
            :padding-top="14"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Explicit width: 320, height: 180, resolution: 4</div>
          <D1Chart
            data-testid="demo-chart-explicit-size-resolution"
            aria-label="Chart with fixed dimensions and resolution 4"
            :data="subtleLineSeries"
            :width="320"
            :height="180"
            :resolution="4"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Reference Lines, Raw ChartDataList Types & All-in-One Mixed Chart">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">All 4 Series Mixed (Bar + Line + Scatter + Reference + Legend)</div>
          <D1Chart
            data-testid="demo-chart-mixed-reference-lines"
            aria-label="Mixed bar, line, scatter, and labeled reference line chart"
            :data="mixedAllFourSeries"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
            show-legend
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">ReferenceLine styles (solid, dotted) &amp; showLabel: false</div>
          <D1Chart
            data-testid="demo-chart-reference-lines-hidden-label"
            aria-label="Mixed chart with solid, dotted, and unlabeled reference lines"
            :data="[
              mixedAllFourSeries[1],
              { name: 'refSolid', label: 'Ceiling', type: 'reference', palette: 'rose', data: [{ x: 1, y: 15000, label: 'Ceiling (solid)' }], attrs: { lineStyle: 'solid' } },
              { name: 'refDotted', label: 'Mid', type: 'reference', palette: 'indigo', data: [{ x: 1, y: 13200, label: 'Mid (dotted)' }], attrs: { lineStyle: 'dotted' } },
              { name: 'refNoLabel', label: 'Silent Floor', type: 'reference', palette: 'amber', data: [{ x: 1, y: 11800, label: 'Hidden' }], attrs: { showLabel: false } }
            ]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Vertical Reference Lines (direction: y on reference series)</div>
          <D1Chart
            data-testid="demo-chart-reference-lines-vertical"
            aria-label="Line chart with vertical reference milestone lines"
            :data="[
              mixedAllFourSeries[1],
              { name: 'milestonesRef', label: 'Milestones', type: 'reference', direction: 'y', palette: 'violet', data: chartVerticalReferenceLineData }
            ]"
            :grid-lines="chartGridLinesFull"
            :tick-count-x="0"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-grid-axis__caption">Raw ChartDataList via `type` prop (line / bar / scatter / reference)</div>
          <D1Grid>
            <D1GridItem
              v-for="seriesType in rawTypes"
              :key="`raw-${seriesType}`"
              base="12"
              md="6"
            >
              <div class="d1-font--labelSmall demo-chart-grid-axis__caption">type: {{ seriesType }}</div>
              <D1Chart
                :data-testid="`demo-chart-raw-${seriesType}`"
                :aria-label="`Raw data chart with type ${seriesType}`"
                :type="seriesType"
                :data="seriesType === 'scatter' ? chartScatterClusterA : seriesType === 'reference' ? chartReferenceLineData : chartCompactData"
              />
            </D1GridItem>
          </D1Grid>
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-grid-axis {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__autoHeader {
    @include ui.flexBetween;
    flex-wrap: wrap;
    gap: ui.v('?sys.spacing.xs');
    margin-bottom: ui.v('?sys.spacing.xs');
  }

  &__controls {
    @include ui.flexX;
    gap: ui.v('?sys.spacing.x');
  }

  &__autoFrame {
    position: relative;
    width: 100%;
    border-radius: ui.v('?sys.rounded.md');
    border-style: dashed;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
  }
}
</style>
