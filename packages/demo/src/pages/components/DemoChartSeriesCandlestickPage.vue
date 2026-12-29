<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ChartGridLineList } from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

type CandleStyle = 'filled' | 'hollow'

const maxSizeChoices: readonly number[] = [10, 18, 28]
const wickWidthChoices: readonly number[] = [1, 1.5, 2.5]
const radiusChoices: readonly number[] = [0, 2, 5]

const candleStyle = ref<CandleStyle>('filled')
const maxSize = ref<number>(18)
const wickWidth = ref<number>(1.5)
const borderRadius = ref<number>(2)
const customPalettes = ref<boolean>(false)
const focusIndex = ref<number | undefined>(undefined)

const tradingGridLines: ChartGridLineList = [
  { name: 't0', x: 0, label: 'Mon' },
  { name: 't1', x: 1, label: 'Tue' },
  { name: 't2', x: 2, label: 'Wed' },
  { name: 't3', x: 3, label: 'Thu' },
  { name: 't4', x: 4, label: 'Fri' },
  { name: 't5', x: 5, label: 'Sat' }
]

const ohlcData = [
  { x: 0, open: 102, high: 118, low: 98, close: 114 },
  { x: 1, open: 114, high: 122, low: 104, close: 106 },
  { x: 2, open: 106, high: 112, low: 100, close: 106 },
  { x: 3, open: 106, high: 128, low: 103, close: 125 },
  { x: 4, open: 125, high: 132, low: 114, close: 118 },
  { x: 5, open: 118, high: 138, low: 116, close: 135 }
]

const activeSummary = computed(() => ({
  candleStyle: candleStyle.value,
  maxSize: maxSize.value,
  wickWidth: wickWidth.value,
  borderRadius: borderRadius.value,
  palettePositive: customPalettes.value ? 'teal' : 'default (success)',
  paletteNegative: customPalettes.value ? 'amber' : 'default (error)',
  focusIndex: focusIndex.value ?? 'none'
}))

const onReset = (): void => {
  candleStyle.value = 'filled'
  maxSize.value = 18
  wickWidth.value = 1.5
  borderRadius.value = 2
  customPalettes.value = false
  focusIndex.value = undefined
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesCandlestick">
    <D1Section description="Financial OHLC Candlestick series with bullish, bearish, and neutral doji candles, filled and hollow styles, custom bullish/bearish palettes, wick/body sizing, focus highlight, dark mode, RTL, and standalone usage">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button
              size="xs"
              :primary="candleStyle === 'hollow'"
              :outline="candleStyle !== 'hollow'"
              :label="`candleStyle: ${candleStyle}`"
              @click="candleStyle = candleStyle === 'filled' ? 'hollow' : 'filled'"
            />
            <D1Button size="xs" outline :label="`maxSize: ${maxSize}px`" @click="maxSize = nextValue(maxSizeChoices, maxSize)"/>
            <D1Button size="xs" outline :label="`wickWidth: ${wickWidth}px`" @click="wickWidth = nextValue(wickWidthChoices, wickWidth)"/>
            <D1Button size="xs" outline :label="`borderRadius: ${borderRadius}px`" @click="borderRadius = nextValue(radiusChoices, borderRadius)"/>
            <D1Button
              size="xs"
              :primary="customPalettes"
              :outline="!customPalettes"
              :label="`customPalettes: ${customPalettes ? 'teal/amber' : 'default'}`"
              @click="customPalettes = !customPalettes"
            />
            <D1Button
              size="xs"
              outline
              :label="`focusIndex: ${focusIndex ?? 'none'}`"
              @click="focusIndex = focusIndex === undefined ? 0 : (focusIndex === 0 ? 3 : undefined)"
            />
            <D1Button size="xs" outline label="Reset" @click="onReset"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1Chart
            data-testid="demo-series-candlestick-interactive"
            type="candlestick"
            aria-label="Interactive OHLC candlestick chart"
            :grid-lines="tradingGridLines"
            :tick-count-x="0"
            :min-y="90"
            :max-y="145"
            :data="[{
              name: 'acmeStock',
              label: 'ACME Corp',
              type: 'candlestick',
              data: ohlcData,
              attrs: {
                candleStyle,
                maxSize,
                wickWidth,
                borderRadius,
                palettePositive: customPalettes ? 'teal' : undefined,
                paletteNegative: customPalettes ? 'amber' : undefined,
                focusIndex
              }
            }]"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Candle Styles: Filled vs Hollow & Reference Price Target">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-candlestick__caption">candleStyle: filled + Support/Resistance Reference</div>
              <D1Chart
                aria-label="Filled candlestick with reference line"
                :grid-lines="tradingGridLines"
                :tick-count-x="0"
                :min-y="90"
                :max-y="145"
                show-legend
                :data="[
                  { name: 'ohlcFilled', label: 'OHLC (Filled)', type: 'candlestick', data: ohlcData, attrs: { candleStyle: 'filled' } },
                  { name: 'support', label: 'Support 104', type: 'reference', palette: 'indigo', data: [{ y: 104, label: 'Support' }] }
                ]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-candlestick__caption">candleStyle: hollow (unfilled bullish bodies)</div>
              <D1Chart
                type="candlestick"
                aria-label="Hollow candlestick chart"
                :grid-lines="tradingGridLines"
                :tick-count-x="0"
                :min-y="90"
                :max-y="145"
                :data="[{ name: 'ohlcHollow', label: 'OHLC (Hollow)', type: 'candlestick', data: ohlcData, attrs: { candleStyle: 'hollow' } }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Doji / Single Candle Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-candlestick__caption">Standalone &lt;D1ChartSeriesCandlestick /&gt;</div>
              <div class="demo-series-candlestick__standalone">
                <D1ChartSeriesCandlestick
                  :width="360"
                  :height="192"
                  :data="ohlcData"
                  :min-x="-0.5"
                  :max-x="5.5"
                  :min-y="90"
                  :max-y="145"
                  candle-style="filled"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-candlestick__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                type="candlestick"
                aria-label="Dark mode candlestick chart"
                :grid-lines="tradingGridLines"
                :tick-count-x="0"
                :min-y="90"
                :max-y="145"
                :data="[{ name: 'darkOhlc', type: 'candlestick', data: ohlcData, attrs: { candleStyle: 'hollow' } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-candlestick__caption">RTL + All-Doji (open === close) Boundary</div>
              <D1Chart
                type="candlestick"
                aria-label="RTL doji boundary candlestick chart"
                :min-y="90"
                :max-y="130"
                :data="[{
                  name: 'dojiOnly',
                  type: 'candlestick',
                  data: [
                    { x: 0, open: 105, high: 115, low: 95, close: 105 },
                    { x: 1, open: 112, high: 124, low: 102, close: 112 }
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

.demo-series-candlestick {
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
