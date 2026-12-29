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

type WaterfallBarStyle = 'filled' | 'tinted' | 'gradient'

const barStyles: readonly WaterfallBarStyle[] = ['filled', 'tinted', 'gradient']
const labelModes: readonly ChartVisibilityMode[] = ['all', 'edge', 'none']
const maxSizeChoices: readonly number[] = [18, 32, 46]

const barStyle = ref<WaterfallBarStyle>('filled')
const direction = ref<ChartAxisDirection>('x')
const showConnectors = ref<boolean>(true)
const labelVisibility = ref<ChartVisibilityMode>('all')
const coloredLabel = ref<boolean>(false)
const customPalettes = ref<boolean>(false)
const maxSize = ref<number>(32)
const focusIndex = ref<number | undefined>(undefined)

const pnlGridX: ChartGridLineList = [
  { name: 'w0', x: 0, label: 'Revenue' },
  { name: 'w1', x: 1, label: 'Upsell' },
  { name: 'w2', x: 2, label: 'COGS' },
  { name: 'w3', x: 3, label: 'Marketing' },
  { name: 'w4', x: 4, label: 'R&D' },
  { name: 'w5', x: 5, label: 'Net Profit' }
]

const pnlGridY: ChartGridLineList = [
  { name: 'wy0', y: 0, label: 'Revenue' },
  { name: 'wy1', y: 1, label: 'Upsell' },
  { name: 'wy2', y: 2, label: 'COGS' },
  { name: 'wy3', y: 3, label: 'Marketing' },
  { name: 'wy4', y: 4, label: 'Net Profit' }
]

const pnlDataX: ChartDataList = [
  { x: 0, y: 180 },
  { x: 1, y: 65 },
  { x: 2, y: -70 },
  { x: 3, y: -45 },
  { x: 4, y: -35 },
  { x: 5, isTotal: true }
]

const pnlDataY: ChartDataList = [
  { x: 180, y: 0 },
  { x: 65, y: 1 },
  { x: -70, y: 2 },
  { x: -45, y: 3 },
  { y: 4, isTotal: true }
]

const activeSummary = computed(() => ({
  barStyle: barStyle.value,
  direction: direction.value,
  showConnectors: showConnectors.value,
  labelVisibility: labelVisibility.value,
  coloredLabel: coloredLabel.value,
  customPalettes: customPalettes.value ? 'teal / amber / purple' : 'default (success / error / primary)',
  maxSize: maxSize.value,
  focusIndex: focusIndex.value ?? 'none'
}))

const onReset = (): void => {
  barStyle.value = 'filled'
  direction.value = 'x'
  showConnectors.value = true
  labelVisibility.value = 'all'
  coloredLabel.value = false
  customPalettes.value = false
  maxSize.value = 32
  focusIndex.value = undefined
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesWaterfall">
    <D1Section description="Cumulative delta / P&L bridge waterfall series with automatic positive/negative/total styling, dashed step connectors, vertical & horizontal orientation, dark mode, RTL, and standalone usage">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button size="xs" outline :label="`barStyle: ${barStyle}`" @click="barStyle = nextValue(barStyles, barStyle)"/>
            <D1Button
              size="xs"
              :primary="direction === 'y'"
              :outline="direction !== 'y'"
              :label="`direction: ${direction}`"
              @click="direction = direction === 'x' ? 'y' : 'x'"
            />
            <D1Button
              size="xs"
              :primary="showConnectors"
              :outline="!showConnectors"
              :label="`showConnectors: ${showConnectors ? 'ON' : 'OFF'}`"
              @click="showConnectors = !showConnectors"
            />
            <D1Button size="xs" outline :label="`labelVisibility: ${labelVisibility}`" @click="labelVisibility = nextValue(labelModes, labelVisibility)"/>
            <D1Button
              size="xs"
              :primary="coloredLabel"
              :outline="!coloredLabel"
              :label="`coloredLabel: ${coloredLabel ? 'ON' : 'OFF'}`"
              @click="coloredLabel = !coloredLabel"
            />
            <D1Button
              size="xs"
              :primary="customPalettes"
              :outline="!customPalettes"
              :label="`customPalettes: ${customPalettes ? 'ON' : 'default'}`"
              @click="customPalettes = !customPalettes"
            />
            <D1Button size="xs" outline :label="`maxSize: ${maxSize}px`" @click="maxSize = nextValue(maxSizeChoices, maxSize)"/>
            <D1Button
              size="xs"
              outline
              :label="`focusIndex: ${focusIndex ?? 'none'}`"
              @click="focusIndex = focusIndex === undefined ? 2 : (focusIndex === 2 ? 5 : undefined)"
            />
            <D1Button size="xs" outline label="Reset" @click="onReset"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1Chart
            data-testid="demo-series-waterfall-interactive"
            type="waterfall"
            aria-label="Interactive P&L waterfall chart"
            :direction="direction"
            :grid-lines="direction === 'y' ? pnlGridY : pnlGridX"
            :tick-count-x="direction === 'y' ? 4 : 0"
            :tick-count-y="direction === 'y' ? 0 : 4"
            :min-x="direction === 'y' ? 0 : undefined"
            :max-x="direction === 'y' ? 260 : undefined"
            :min-y="direction === 'x' ? 0 : -0.4"
            :max-y="direction === 'x' ? 260 : 4.4"
            :label-visibility="labelVisibility"
            :data="[{
              name: 'pnlInteractive',
              label: 'Quarterly P&L ($K)',
              type: 'waterfall',
              palette: 'indigo',
              data: direction === 'y' ? pnlDataY : pnlDataX,
              attrs: {
                barStyle,
                showConnectors,
                coloredLabel,
                maxSize,
                palettePositive: customPalettes ? 'teal' : undefined,
                paletteNegative: customPalettes ? 'amber' : undefined,
                paletteTotal: customPalettes ? 'purple' : undefined,
                focusIndex
              }
            }]"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Bar Styles (filled, tinted, gradient)">
        <D1Grid>
          <D1GridItem v-for="styleItem in barStyles" :key="styleItem" base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-waterfall__caption">barStyle: {{ styleItem }}</div>
              <D1Chart
                type="waterfall"
                :aria-label="`Waterfall barStyle ${styleItem}`"
                :grid-lines="pnlGridX"
                :tick-count-x="0"
                :min-y="0"
                :max-y="260"
                label-visibility="all"
                :data="[{
                  name: `wf-${styleItem}`,
                  type: 'waterfall',
                  palette: 'indigo',
                  data: pnlDataX,
                  attrs: { barStyle: styleItem, showConnectors: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Sub-Zero Crossing">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-waterfall__caption">Standalone &lt;D1ChartSeriesWaterfall /&gt;</div>
              <div class="demo-series-waterfall__standalone">
                <D1ChartSeriesWaterfall
                  :width="360"
                  :height="192"
                  :data="pnlDataX"
                  :min-x="-0.5"
                  :max-x="5.5"
                  :min-y="0"
                  :max-y="260"
                  palette="indigo"
                  label-visibility="all"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-waterfall__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                type="waterfall"
                aria-label="Dark mode waterfall chart"
                :grid-lines="pnlGridX"
                :tick-count-x="0"
                :min-y="0"
                :max-y="260"
                label-visibility="all"
                :data="[{ name: 'darkWf', type: 'waterfall', palette: 'sky', data: pnlDataX, attrs: { barStyle: 'tinted', showConnectors: true } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-waterfall__caption">RTL + Net Loss Crossing Below Zero</div>
              <D1Chart
                type="waterfall"
                aria-label="RTL waterfall crossing below zero"
                :min-y="-80"
                :max-y="100"
                label-visibility="all"
                :data="[{
                  name: 'lossWf',
                  type: 'waterfall',
                  palette: 'indigo',
                  data: [
                    { x: 0, y: 60 },
                    { x: 1, y: -95 },
                    { x: 2, y: -25 },
                    { x: 3, y: 20 },
                    { x: 4, isTotal: true }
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

.demo-series-waterfall {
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
