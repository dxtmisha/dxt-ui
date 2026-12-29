<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartDataList,
  ChartGridLineList
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type BoxStyle = 'tinted' | 'filled' | 'outlined'

const boxStyles: readonly BoxStyle[] = ['tinted', 'filled', 'outlined']
const palettes: readonly string[] = ['purple', 'indigo', 'teal', 'emerald', 'amber']
const maxSizeChoices: readonly number[] = [18, 28, 40]
const strokeWidthChoices: readonly number[] = [1, 1.5, 2.5]

const boxStyle = ref<BoxStyle>('tinted')
const direction = ref<ChartAxisDirection>('x')
const showOutliers = ref<boolean>(true)
const palette = ref<string>('purple')
const maxSize = ref<number>(28)
const strokeWidth = ref<number>(1.5)
const focusIndex = ref<number | undefined>(undefined)

const serviceGridX: ChartGridLineList = [
  { name: 'b0', x: 0, label: 'Auth' },
  { name: 'b1', x: 1, label: 'Search' },
  { name: 'b2', x: 2, label: 'Checkout' },
  { name: 'b3', x: 3, label: 'Reports' }
]

const serviceGridY: ChartGridLineList = [
  { name: 'by0', y: 0, label: 'Auth' },
  { name: 'by1', y: 1, label: 'Search' },
  { name: 'by2', y: 2, label: 'Checkout' },
  { name: 'by3', y: 3, label: 'Reports' }
]

const verticalData: ChartDataList = [
  { x: 0, min: 14, q1: 26, median: 38, q3: 52, max: 68, outliers: [88] },
  { x: 1, min: 22, q1: 38, median: 54, q3: 72, max: 90, outliers: [112] },
  { x: 2, min: 18, q1: 30, median: 44, q3: 58, max: 76 },
  { x: 3, min: 32, q1: 48, median: 66, q3: 84, max: 104, outliers: [12, 122] }
]

const horizontalData: ChartDataList = [
  { y: 0, min: 14, q1: 26, median: 38, q3: 52, max: 68, outliers: [88] },
  { y: 1, min: 22, q1: 38, median: 54, q3: 72, max: 90, outliers: [112] },
  { y: 2, min: 18, q1: 30, median: 44, q3: 58, max: 76 },
  { y: 3, min: 32, q1: 48, median: 66, q3: 84, max: 104, outliers: [12, 122] }
]

const activeSummary = computed(() => ({
  boxStyle: boxStyle.value,
  direction: direction.value,
  showOutliers: showOutliers.value,
  palette: palette.value,
  maxSize: maxSize.value,
  strokeWidth: strokeWidth.value,
  focusIndex: focusIndex.value ?? 'none'
}))

const onReset = (): void => {
  boxStyle.value = 'tinted'
  direction.value = 'x'
  showOutliers.value = true
  palette.value = 'purple'
  maxSize.value = 28
  strokeWidth.value = 1.5
  focusIndex.value = undefined
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesBoxplot">
    <D1Section description="Statistical Box-and-Whisker series displaying min, Q1, median, Q3, max, and outlier markers with tinted/filled/outlined styles, vertical & horizontal directions, focus highlight, dark mode, RTL, and standalone rendering">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button size="xs" outline :label="`boxStyle: ${boxStyle}`" @click="boxStyle = nextValue(boxStyles, boxStyle)"/>
            <D1Button
              size="xs"
              :primary="direction === 'y'"
              :outline="direction !== 'y'"
              :label="`direction: ${direction}`"
              @click="direction = direction === 'x' ? 'y' : 'x'"
            />
            <D1Button
              size="xs"
              :primary="showOutliers"
              :outline="!showOutliers"
              :label="`showOutliers: ${showOutliers ? 'ON' : 'OFF'}`"
              @click="showOutliers = !showOutliers"
            />
            <D1Button size="xs" outline :label="`palette: ${palette}`" @click="palette = nextValue(palettes, palette)"/>
            <D1Button size="xs" outline :label="`maxSize: ${maxSize}px`" @click="maxSize = nextValue(maxSizeChoices, maxSize)"/>
            <D1Button size="xs" outline :label="`strokeWidth: ${strokeWidth}px`" @click="strokeWidth = nextValue(strokeWidthChoices, strokeWidth)"/>
            <D1Button
              size="xs"
              outline
              :label="`focusIndex: ${focusIndex ?? 'none'}`"
              @click="focusIndex = focusIndex === undefined ? 1 : (focusIndex === 1 ? 3 : undefined)"
            />
            <D1Button size="xs" outline label="Reset" @click="onReset"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1Chart
            data-testid="demo-series-boxplot-interactive"
            type="boxplot"
            aria-label="Interactive latency distribution boxplot"
            :direction="direction"
            :grid-lines="direction === 'y' ? serviceGridY : serviceGridX"
            :tick-count-x="direction === 'y' ? 4 : 0"
            :tick-count-y="direction === 'y' ? 0 : 4"
            :padding-x="direction === 'x' ? 8 : 0"
            :min-x="direction === 'y' ? 0 : undefined"
            :max-x="direction === 'y' ? 130 : undefined"
            :min-y="direction === 'x' ? 0 : -0.4"
            :max-y="direction === 'x' ? 130 : 3.4"
            :data="[{
              name: 'latencyInteractive',
              label: 'Latency (ms)',
              type: 'boxplot',
              palette,
              data: direction === 'y' ? horizontalData : verticalData,
              attrs: {
                boxStyle,
                showOutliers,
                maxSize,
                strokeWidth,
                focusIndex
              }
            }]"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Box Styles (tinted, filled, outlined)">
        <D1Grid>
          <D1GridItem v-for="styleItem in boxStyles" :key="styleItem" base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-boxplot__caption">boxStyle: {{ styleItem }}</div>
              <D1Chart
                type="boxplot"
                :aria-label="`Boxplot style ${styleItem}`"
                :grid-lines="serviceGridX"
                :tick-count-x="0"
                :padding-x="10"
                :min-y="0"
                :max-y="130"
                :data="[{
                  name: `bp-${styleItem}`,
                  type: 'boxplot',
                  palette: 'indigo',
                  data: verticalData,
                  attrs: { boxStyle: styleItem, showOutliers: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Degenerate Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-boxplot__caption">Standalone &lt;D1ChartSeriesBoxplot /&gt;</div>
              <div class="demo-series-boxplot__standalone">
                <D1ChartSeriesBoxplot
                  :width="360"
                  :height="192"
                  :data="verticalData"
                  :min-x="-0.5"
                  :max-x="3.5"
                  :min-y="0"
                  :max-y="130"
                  palette="teal"
                  box-style="tinted"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-boxplot__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                type="boxplot"
                aria-label="Dark mode boxplot"
                :grid-lines="serviceGridX"
                :tick-count-x="0"
                :padding-x="10"
                :min-y="0"
                :max-y="130"
                :data="[{ name: 'darkBp', type: 'boxplot', palette: 'sky', data: verticalData, attrs: { boxStyle: 'filled', showOutliers: true } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-boxplot__caption">RTL + Zero-Spread IQR &amp; Negative Distribution</div>
              <D1Chart
                type="boxplot"
                aria-label="RTL boxplot with negative distribution"
                :padding-x="16"
                :min-y="-40"
                :max-y="80"
                :data="[{
                  name: 'negBp',
                  type: 'boxplot',
                  palette: 'amber',
                  data: [
                    { x: 0, min: -30, q1: -12, median: 0, q3: 14, max: 32, outliers: [55] },
                    { x: 1, min: 20, q1: 20, median: 20, q3: 20, max: 20 }
                  ]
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

.demo-series-boxplot {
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
