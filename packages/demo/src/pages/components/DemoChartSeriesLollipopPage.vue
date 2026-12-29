<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartDataList,
  ChartGridLineList,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type LollipopPointStyle = 'filled' | 'tinted' | 'outlined'

const pointStyles: readonly LollipopPointStyle[] = ['filled', 'tinted', 'outlined']
const labelModes: readonly ChartVisibilityMode[] = ['all', 'edge', 'none']
const palettes: readonly string[] = ['emerald', 'teal', 'indigo', 'amber', 'rose']
const pointSizes: readonly number[] = [8, 12, 16]
const stemWidths: readonly number[] = [1.5, 2.5, 4]

const mode = ref<'lollipop' | 'dumbbell'>('dumbbell')
const direction = ref<ChartAxisDirection>('x')
const pointStyle = ref<LollipopPointStyle>('filled')
const labelVisibility = ref<ChartVisibilityMode>('all')
const coloredLabel = ref<boolean>(false)
const pointSize = ref<number>(12)
const stemWidth = ref<number>(2.5)
const palette = ref<string>('emerald')
const focusIndex = ref<number | undefined>(undefined)

const categoryGridX: ChartGridLineList = [
  { name: 'c0', x: 0, label: 'API' },
  { name: 'c1', x: 1, label: 'Web' },
  { name: 'c2', x: 2, label: 'iOS' },
  { name: 'c3', x: 3, label: 'Android' },
  { name: 'c4', x: 4, label: 'CLI' }
]

const categoryGridY: ChartGridLineList = [
  { name: 'r0', y: 0, label: 'Search' },
  { name: 'r1', y: 1, label: 'Direct' },
  { name: 'r2', y: 2, label: 'Email' },
  { name: 'r3', y: 3, label: 'Partner' }
]

const scalarXData: ChartDataList = [
  { x: 0, y: 68 },
  { x: 1, y: 84 },
  { x: 2, y: 74 },
  { x: 3, y: 56, palette: 'indigo' },
  { x: 4, y: 92 }
]

const dumbbellXData: ChartDataList = [
  { x: 0, y: [24, 68] },
  { x: 1, y: [38, 84] },
  { x: 2, y: [30, 74] },
  { x: 3, y: [18, 56], palette: 'indigo' },
  { x: 4, y: [45, 92] }
]

const scalarYData: ChartDataList = [
  { x: 84, y: 0 },
  { x: 62, y: 1 },
  { x: 48, y: 2 },
  { x: 75, y: 3, palette: 'amber' }
]

const dumbbellYData: ChartDataList = [
  { x: [32, 84], y: 0 },
  { x: [22, 62], y: 1 },
  { x: [18, 48], y: 2 },
  { x: [40, 75], y: 3, palette: 'amber' }
]

const activeDataset = computed(() => {
  if (direction.value === 'y') {
    return mode.value === 'dumbbell' ? dumbbellYData : scalarYData
  }
  return mode.value === 'dumbbell' ? dumbbellXData : scalarXData
})

const activeSummary = computed(() => ({
  mode: mode.value,
  direction: direction.value,
  pointStyle: pointStyle.value,
  labelVisibility: labelVisibility.value,
  coloredLabel: coloredLabel.value,
  pointSize: pointSize.value,
  stemWidth: stemWidth.value,
  palette: palette.value,
  focusIndex: focusIndex.value ?? 'none'
}))

const onReset = (): void => {
  mode.value = 'dumbbell'
  direction.value = 'x'
  pointStyle.value = 'filled'
  labelVisibility.value = 'all'
  coloredLabel.value = false
  pointSize.value = 12
  stemWidth.value = 2.5
  palette.value = 'emerald'
  focusIndex.value = undefined
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesLollipop">
    <D1Section description="Scalar Lollipop and ranged Dumbbell ([min, max]) stem-and-dot series supporting vertical/horizontal directions, point styles, custom dot sizes, stem widths, labels, dark mode, RTL, and standalone rendering">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button
              size="xs"
              :primary="mode === 'dumbbell'"
              :outline="mode !== 'dumbbell'"
              :label="`mode: ${mode}`"
              @click="mode = mode === 'dumbbell' ? 'lollipop' : 'dumbbell'"
            />
            <D1Button
              size="xs"
              :primary="direction === 'y'"
              :outline="direction !== 'y'"
              :label="`direction: ${direction}`"
              @click="direction = direction === 'x' ? 'y' : 'x'"
            />
            <D1Button size="xs" outline :label="`pointStyle: ${pointStyle}`" @click="pointStyle = nextValue(pointStyles, pointStyle)"/>
            <D1Button size="xs" outline :label="`labelVisibility: ${labelVisibility}`" @click="labelVisibility = nextValue(labelModes, labelVisibility)"/>
            <D1Button
              size="xs"
              :primary="coloredLabel"
              :outline="!coloredLabel"
              :label="`coloredLabel: ${coloredLabel ? 'ON' : 'OFF'}`"
              @click="coloredLabel = !coloredLabel"
            />
            <D1Button size="xs" outline :label="`pointSize: ${pointSize}px`" @click="pointSize = nextValue(pointSizes, pointSize)"/>
            <D1Button size="xs" outline :label="`stemWidth: ${stemWidth}px`" @click="stemWidth = nextValue(stemWidths, stemWidth)"/>
            <D1Button size="xs" outline :label="`palette: ${palette}`" @click="palette = nextValue(palettes, palette)"/>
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
            data-testid="demo-series-lollipop-interactive"
            type="lollipop"
            aria-label="Interactive lollipop and dumbbell chart"
            :direction="direction"
            :grid-lines="direction === 'y' ? categoryGridY : categoryGridX"
            :tick-count-x="direction === 'y' ? 4 : 0"
            :tick-count-y="direction === 'y' ? 0 : 4"
            :min-x="direction === 'y' ? 0 : undefined"
            :max-x="direction === 'y' ? 100 : undefined"
            :min-y="direction === 'x' ? 0 : -0.4"
            :max-y="direction === 'x' ? 100 : 3.4"
            :label-visibility="labelVisibility"
            :data="[{
              name: 'interactiveLollipop',
              label: mode === 'dumbbell' ? 'Before → After' : 'Conversion',
              type: 'lollipop',
              palette,
              data: activeDataset,
              attrs: {
                pointStyle,
                coloredLabel,
                pointSize,
                stemWidth,
                focusIndex
              }
            }]"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Point Styles (filled, tinted, outlined)">
        <D1Grid>
          <D1GridItem v-for="styleItem in pointStyles" :key="styleItem" base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-lollipop__caption">pointStyle: {{ styleItem }}</div>
              <D1Chart
                type="lollipop"
                :aria-label="`Lollipop pointStyle ${styleItem}`"
                :grid-lines="categoryGridX"
                :tick-count-x="0"
                :min-y="0"
                :max-y="100"
                label-visibility="all"
                :data="[{
                  name: `lp-${styleItem}`,
                  type: 'lollipop',
                  palette: 'indigo',
                  data: dumbbellXData,
                  attrs: { pointStyle: styleItem, pointSize: 12 }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Negative Values">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-lollipop__caption">Standalone &lt;D1ChartSeriesLollipop /&gt;</div>
              <div class="demo-series-lollipop__standalone">
                <D1ChartSeriesLollipop
                  :width="360"
                  :height="192"
                  :data="scalarXData"
                  :min-x="-0.5"
                  :max-x="4.5"
                  :min-y="0"
                  :max-y="100"
                  palette="teal"
                  label-visibility="all"
                  :point-size="12"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-lollipop__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                type="lollipop"
                direction="y"
                aria-label="Dark mode horizontal dumbbell chart"
                :grid-lines="categoryGridY"
                :tick-count-y="0"
                :min-x="0"
                :max-x="100"
                :min-y="-0.4"
                :max-y="3.4"
                label-visibility="all"
                :data="[{ name: 'darkLollipop', type: 'lollipop', palette: 'sky', data: dumbbellYData, attrs: { pointStyle: 'outlined', pointSize: 12 } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-lollipop__caption">RTL + Negative &amp; Zero Deltas</div>
              <D1Chart
                type="lollipop"
                aria-label="RTL lollipop with negative values"
                :padding-x="10"
                :min-y="-50"
                :max-y="60"
                label-visibility="all"
                :data="[{
                  name: 'negLollipop',
                  type: 'lollipop',
                  palette: 'rose',
                  data: [
                    { x: 0, y: -35 },
                    { x: 1, y: 0 },
                    { x: 2, y: 45 },
                    { x: 3, y: [-20, 30] }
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

.demo-series-lollipop {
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
