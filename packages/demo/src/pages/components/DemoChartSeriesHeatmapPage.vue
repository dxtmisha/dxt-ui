<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartGridLineList,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const labelModes: readonly ChartVisibilityMode[] = ['all', 'edge', 'none']
const palettes: readonly string[] = ['teal', 'indigo', 'emerald', 'amber', 'rose']
const gapChoices: readonly number[] = [0, 2, 4, 8]
const radiusChoices: readonly number[] = [0, 4, 8, 12]

const palette = ref<string>('teal')
const labelVisibility = ref<ChartVisibilityMode>('all')
const coloredLabel = ref<boolean>(false)
const cellGap = ref<number>(4)
const cellRadius = ref<number>(6)
const minOpacity = ref<number>(0.15)
const maxOpacity = ref<number>(0.95)
const focusIndex = ref<number | undefined>(undefined)

const matrixGridLines: ChartGridLineList = [
  { name: 'd0', x: 0, label: 'Mon' },
  { name: 'd1', x: 1, label: 'Tue' },
  { name: 'd2', x: 2, label: 'Wed' },
  { name: 'd3', x: 3, label: 'Thu' },
  { name: 'd4', x: 4, label: 'Fri' },
  { name: 's0', y: 0, label: 'Morning' },
  { name: 's1', y: 1, label: 'Midday' },
  { name: 's2', y: 2, label: 'Evening' }
]

const matrixData = [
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
]

const activeSummary = computed(() => ({
  palette: palette.value,
  labelVisibility: labelVisibility.value,
  coloredLabel: coloredLabel.value,
  cellGap: cellGap.value,
  cellRadius: cellRadius.value,
  minOpacity: minOpacity.value,
  maxOpacity: maxOpacity.value,
  focusIndex: focusIndex.value ?? 'none'
}))

const onReset = (): void => {
  palette.value = 'teal'
  labelVisibility.value = 'all'
  coloredLabel.value = false
  cellGap.value = 4
  cellRadius.value = 6
  minOpacity.value = 0.15
  maxOpacity.value = 0.95
  focusIndex.value = undefined
}

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Page label="ChartSeriesHeatmap">
    <D1Section description="2D color-intensity matrix series supporting custom cell gap/radius, opacity scaling, per-cell palette highlights, value labels, focus state, dark mode, RTL, and standalone rendering">
      <D1Group label="Minimal Default Reference & Interactive Controls">
        <DemoBox>
          <DemoFlex>
            <D1Button size="xs" outline :label="`palette: ${palette}`" @click="palette = nextValue(palettes, palette)"/>
            <D1Button size="xs" outline :label="`labelVisibility: ${labelVisibility}`" @click="labelVisibility = nextValue(labelModes, labelVisibility)"/>
            <D1Button
              size="xs"
              :primary="coloredLabel"
              :outline="!coloredLabel"
              :label="`coloredLabel: ${coloredLabel ? 'ON' : 'OFF'}`"
              @click="coloredLabel = !coloredLabel"
            />
            <D1Button size="xs" outline :label="`cellGap: ${cellGap}px`" @click="cellGap = nextValue(gapChoices, cellGap)"/>
            <D1Button size="xs" outline :label="`cellRadius: ${cellRadius}px`" @click="cellRadius = nextValue(radiusChoices, cellRadius)"/>
            <D1Button
              size="xs"
              outline
              :label="`focusIndex: ${focusIndex ?? 'none'}`"
              @click="focusIndex = focusIndex === undefined ? 7 : (focusIndex === 7 ? 14 : undefined)"
            />
            <D1Button size="xs" outline label="Reset" @click="onReset"/>
          </DemoFlex>
        </DemoBox>

        <DemoBox>
          <D1Chart
            data-testid="demo-series-heatmap-interactive"
            type="heatmap"
            aria-label="Interactive activity heatmap"
            :grid-lines="matrixGridLines"
            :tick-count-x="0"
            :tick-count-y="0"
            :min-x="-0.5"
            :max-x="4.5"
            :min-y="-0.5"
            :max-y="2.5"
            :label-visibility="labelVisibility"
            :data="[{
              name: 'activityMatrix',
              label: 'Active Sessions',
              type: 'heatmap',
              palette,
              data: matrixData,
              attrs: {
                coloredLabel,
                cellGap,
                cellRadius,
                minOpacity,
                maxOpacity,
                focusIndex
              }
            }]"
          />
        </DemoBox>

        <DemoValue label="Active Props" :value="activeSummary"/>
      </D1Group>

      <D1Group label="Dense Matrix, Flush Tiles & Per-Cell Palette Highlights">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-heatmap__caption">Flush Tiles (cellGap: 0, cellRadius: 0)</div>
              <D1Chart
                type="heatmap"
                aria-label="Flush tile heatmap"
                :grid-lines="matrixGridLines"
                :tick-count-x="0"
                :tick-count-y="0"
                :min-x="-0.5"
                :max-x="4.5"
                :min-y="-0.5"
                :max-y="2.5"
                label-visibility="none"
                :data="[{ name: 'flush', type: 'heatmap', palette: 'indigo', data: matrixData, attrs: { cellGap: 0, cellRadius: 0 } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-heatmap__caption">Rounded Pills + Colored Labels + Anomaly Highlight</div>
              <D1Chart
                type="heatmap"
                aria-label="Rounded heatmap with colored labels"
                :grid-lines="matrixGridLines"
                :tick-count-x="0"
                :tick-count-y="0"
                :min-x="-0.5"
                :max-x="4.5"
                :min-y="-0.5"
                :max-y="2.5"
                label-visibility="all"
                :data="[{
                  name: 'rounded',
                  type: 'heatmap',
                  palette: 'emerald',
                  data: matrixData,
                  attrs: { cellGap: 6, cellRadius: 10, coloredLabel: true }
                }]"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Standalone Usage, Dark Mode (.d1-dark), RTL & Boundaries">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox>
              <div class="d1-font--labelSmall demo-series-heatmap__caption">Standalone &lt;D1ChartSeriesHeatmap /&gt;</div>
              <div class="demo-series-heatmap__standalone">
                <D1ChartSeriesHeatmap
                  :width="360"
                  :height="192"
                  :data="matrixData"
                  :min-x="-0.5"
                  :max-x="4.5"
                  :min-y="-0.5"
                  :max-y="2.5"
                  palette="purple"
                  label-visibility="all"
                  :cell-gap="4"
                  :cell-radius="6"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="d1-dark d1-main">
              <div class="d1-font--labelSmall demo-series-heatmap__caption">Dark Mode (.d1-dark)</div>
              <D1Chart
                type="heatmap"
                aria-label="Dark mode heatmap"
                :grid-lines="matrixGridLines"
                :tick-count-x="0"
                :tick-count-y="0"
                :min-x="-0.5"
                :max-x="4.5"
                :min-y="-0.5"
                :max-y="2.5"
                label-visibility="all"
                :data="[{ name: 'darkHeat', type: 'heatmap', palette: 'sky', data: matrixData, attrs: { cellGap: 4, cellRadius: 6 } }]"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox dir="rtl">
              <div class="d1-font--labelSmall demo-series-heatmap__caption">RTL + Uniform Values (Zero Variance)</div>
              <D1Chart
                type="heatmap"
                aria-label="RTL heatmap with uniform values"
                :min-x="-0.5"
                :max-x="2.5"
                :min-y="-0.5"
                :max-y="1.5"
                label-visibility="all"
                :data="[{
                  name: 'uniform',
                  type: 'heatmap',
                  palette: 'rose',
                  data: [
                    { x: 0, y: 0, value: 50 },
                    { x: 1, y: 0, value: 50 },
                    { x: 2, y: 0, value: 50 },
                    { x: 0, y: 1, value: 50 },
                    { x: 1, y: 1, value: 50 },
                    { x: 2, y: 1, value: 50 }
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

.demo-series-heatmap {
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
