<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartDataList,
  ChartGridLineList,
  ChartLineCurve,
  ChartLineStyle
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type RangeAreaStyle = 'tinted' | 'soft' | 'gradient' | 'filled'

const areaStyles: readonly RangeAreaStyle[] = ['tinted', 'soft', 'gradient', 'filled']
const lineStyles: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const curves: readonly ChartLineCurve[] = ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter']
const palettes: readonly string[] = ['indigo', 'teal', 'emerald', 'amber', 'rose']

const areaStyle = ref<RangeAreaStyle>('tinted')
const lineStyle = ref<ChartLineStyle>('solid')
const curve = ref<ChartLineCurve>('smooth')
const showBoundaries = ref<boolean>(true)
const connectNulls = ref<boolean>(false)
const direction = ref<ChartAxisDirection>('x')
const palette = ref<string>('indigo')

const monthGridLines: ChartGridLineList = [
  { name: 'm0', x: 0, label: 'Jan' },
  { name: 'm1', x: 1, label: 'Feb' },
  { name: 'm2', x: 2, label: 'Mar' },
  { name: 'm3', x: 3, label: 'Apr' },
  { name: 'm4', x: 4, label: 'May' },
  { name: 'm5', x: 5, label: 'Jun' }
]

const verticalGridLines: ChartGridLineList = [
  { name: 'v0', y: 0, label: 'Q1' },
  { name: 'v1', y: 1, label: 'Q2' },
  { name: 'v2', y: 2, label: 'Q3' },
  { name: 'v3', y: 3, label: 'Q4' }
]

const bandData: ChartDataList = [
  { x: 0, y: [22, 48] },
  { x: 1, y: [30, 64] },
  { x: 2, y: [26, 56] },
  { x: 3, y: [40, 78] },
  { x: 4, y: [50, 88] },
  { x: 5, y: [58, 96] }
]

const bandDataWithNull: ChartDataList = [
  { x: 0, y: [20, 44] },
  { x: 1, y: [28, 60] },
  { x: 2, y: null },
  { x: 3, y: [38, 72] },
  { x: 4, y: [48, 86] },
  { x: 5, y: [54, 94] }
]

const medianData: ChartDataList = [
  { x: 0, y: 35 },
  { x: 1, y: 47 },
  { x: 2, y: 41 },
  { x: 3, y: 59 },
  { x: 4, y: 69 },
  { x: 5, y: 77 }
]

const horizontalBandData: ChartDataList = [
  { x: [18, 46], y: 0 },
  { x: [28, 66], y: 1 },
  { x: [36, 78], y: 2 },
  { x: [52, 94], y: 3 }
]

const activeDataset = computed(() => (
  direction.value === 'y'
    ? horizontalBandData
    : (connectNulls.value ? bandDataWithNull : bandData)
))

const activeSummary = computed(() => ({
  areaStyle: areaStyle.value,
  lineStyle: lineStyle.value,
  curve: curve.value,
  showBoundaries: showBoundaries.value,
  connectNulls: connectNulls.value,
  direction: direction.value,
  palette: palette.value
}))

const onReset = (): void => {
  areaStyle.value = 'tinted'
  lineStyle.value = 'solid'
  curve.value = 'smooth'
  showBoundaries.value = true
  connectNulls.value = false
  direction.value = 'x'
  palette.value = 'indigo'
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesRange">
    <D1Section description="Confidence interval, temperature envelope, and min/max range band series supporting area styles, boundary strokes, curve modes, null gap bridging, horizontal orientation, dark mode, RTL, and standalone usage">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button size="xs" outline :label="`areaStyle: ${areaStyle}`" @click="areaStyle = nextValue(areaStyles, areaStyle)"/>
            <D1Button size="xs" outline :label="`lineStyle: ${lineStyle}`" @click="lineStyle = nextValue(lineStyles, lineStyle)"/>
            <D1Button size="xs" outline :label="`curve: ${curve}`" @click="curve = nextValue(curves, curve)"/>
            <D1Button
              size="xs"
              :primary="showBoundaries"
              :outline="!showBoundaries"
              :label="`showBoundaries: ${showBoundaries ? 'ON' : 'OFF'}`"
              @click="showBoundaries = !showBoundaries"
            />
            <D1Button
              size="xs"
              :primary="connectNulls"
              :outline="!connectNulls"
              :label="`connectNulls: ${connectNulls ? 'ON' : 'OFF'}`"
              @click="connectNulls = !connectNulls"
            />
            <D1Button
              size="xs"
              :primary="direction === 'y'"
              :outline="direction !== 'y'"
              :label="`direction: ${direction}`"
              @click="direction = direction === 'x' ? 'y' : 'x'"
            />
            <D1Button size="xs" outline :label="`palette: ${palette}`" @click="palette = nextValue(palettes, palette)"/>
            <D1Button size="xs" outline label="Reset" @click="onReset"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1Chart
            data-testid="demo-series-range-interactive"
            aria-label="Interactive range band chart"
            :direction="direction"
            :grid-lines="direction === 'y' ? verticalGridLines : monthGridLines"
            :tick-count-x="direction === 'y' ? 4 : 0"
            :tick-count-y="direction === 'y' ? 0 : 4"
            :min-x="direction === 'y' ? 0 : undefined"
            :max-x="direction === 'y' ? 100 : undefined"
            :min-y="direction === 'x' ? 0 : -0.3"
            :max-y="direction === 'x' ? 100 : 3.3"
            :data="[{
              name: 'interactiveRange',
              label: 'P10–P90 Band',
              type: 'range',
              palette,
              data: activeDataset,
              attrs: {
                areaStyle,
                lineStyle,
                curve,
                showBoundaries,
                connectNulls
              }
            }]"
            show-legend
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Area Styles (tinted, soft, gradient, filled)">
        <D1Grid>
          <D1GridItem v-for="styleItem in areaStyles" :key="styleItem" base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-range__caption">areaStyle: {{ styleItem }}</div>
              <D1Chart
                :aria-label="`Range band areaStyle ${styleItem}`"
                :grid-lines="monthGridLines"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                :data="[{
                  name: `range-${styleItem}`,
                  label: `Range (${styleItem})`,
                  type: 'range',
                  palette: 'teal',
                  data: bandData,
                  attrs: { areaStyle: styleItem, showBoundaries: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Null Gaps (connectNulls: false vs true) & Forecast Band + Median Line">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-range__caption">connectNulls: false (split segments)</div>
              <D1Chart
                aria-label="Range band with split null gap"
                :grid-lines="monthGridLines"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                :data="[{
                  name: 'nullSplit',
                  type: 'range',
                  palette: 'amber',
                  data: bandDataWithNull,
                  attrs: { connectNulls: false, showBoundaries: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-range__caption">connectNulls: true (bridged band)</div>
              <D1Chart
                aria-label="Range band with bridged null gap"
                :grid-lines="monthGridLines"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                :data="[{
                  name: 'nullBridge',
                  type: 'range',
                  palette: 'emerald',
                  data: bandDataWithNull,
                  attrs: { connectNulls: true, showBoundaries: true, lineStyle: 'dashed' }
                }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-range__caption">Composed Range Band + Median Line</div>
              <D1Chart
                aria-label="Forecast confidence band with median line"
                :grid-lines="monthGridLines"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                show-legend
                :data="[
                  { name: 'band', label: 'P10–P90', type: 'range', palette: 'indigo', data: bandData, attrs: { areaStyle: 'gradient', showBoundaries: true, lineStyle: 'dotted' } },
                  { name: 'median', label: 'Median', type: 'line', palette: 'indigo', data: medianData, attrs: { areaStyle: 'none' } }
                ]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-range__caption">Standalone &lt;D1ChartSeriesRange /&gt;</div>
              <div class="demo-series-range__standalone">
                <D1ChartSeriesRange
                  :width="360"
                  :height="192"
                  :data="bandData"
                  :min-x="0"
                  :max-x="5"
                  :min-y="0"
                  :max-y="100"
                  palette="purple"
                  area-style="tinted"
                  show-boundaries
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-range__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                aria-label="Dark mode range chart"
                :grid-lines="monthGridLines"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                :data="[{ name: 'darkRange', type: 'range', palette: 'sky', data: bandData, attrs: { areaStyle: 'gradient', showBoundaries: true } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-range__caption">RTL (dir="rtl") + Negative &amp; Empty</div>
              <D1Chart
                aria-label="RTL range chart with negative values"
                :min-y="-40"
                :max-y="60"
                :data="[{
                  name: 'negativeRange',
                  type: 'range',
                  palette: 'rose',
                  data: [
                    { x: 0, y: [-30, 10] },
                    { x: 1, y: [-15, 25] },
                    { x: 2, y: [5, 48] }
                  ],
                  attrs: { showBoundaries: true, curve: 'linear' }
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

.demo-series-range {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__standalone {
    position: relative;
    width: 100%;
    height: ui.v('?ref.spacing.48');
  }
}
</style>
