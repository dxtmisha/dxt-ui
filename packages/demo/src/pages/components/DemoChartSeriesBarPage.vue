<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartBarStyle,
  ChartDataList,
  ChartSeriesList,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const barData: ChartDataList = [
  { x: 1, y: 30 },
  { x: 2, y: 80 },
  { x: 3, y: 55 }
]

const horizontalData: ChartDataList = [
  { x: 30, y: 1 },
  { x: 80, y: 2 },
  { x: 55, y: 3 }
]

const rangeData: ChartDataList = [
  { x: 1, y: 25 },
  { x: 2, y: -25 },
  { x: 3, y: [-10, 40] }
]

const contextSeries: ChartSeriesList = [
  { name: 'bar-a', label: 'Bar A', type: 'bar', palette: 'blue', data: barData },
  { name: 'bar-b', label: 'Bar B', type: 'bar', palette: 'teal', data: [{ x: 1, y: 45 }, { x: 2, y: 60 }, { x: 3, y: 35 }] }
]

const barStyleOptions: readonly ChartBarStyle[] = ['filled', 'tinted', 'gradient']

const direction = ref<ChartAxisDirection>('x')
const barStyle = ref<ChartBarStyle>('filled')
const showConnectors = ref<boolean>(false)
const floating = ref<boolean>(false)
const labelVisibility = ref<ChartVisibilityMode>('all')
const isMounted = ref<boolean>(true)

const activeState = computed(() => ({
  direction: direction.value,
  barStyle: barStyle.value,
  showConnectors: showConnectors.value,
  floating: floating.value,
  labelVisibility: labelVisibility.value
}))

const cycleBarStyle = (): void => {
  const nextIndex = (barStyleOptions.indexOf(barStyle.value) + 1) % barStyleOptions.length
  barStyle.value = barStyleOptions[nextIndex]
}

const resetInteractive = (): void => {
  direction.value = 'x'
  barStyle.value = 'filled'
  showConnectors.value = false
  floating.value = false
  labelVisibility.value = 'all'
}
</script>

<template>
  <D1Page label="ChartSeriesBar">
    <D1Section description="SVG bar and column chart series with vertical/horizontal orientation, negative/range values, connectors, floating insets, and labels">
      <D1Group label="Direction & Bar Styles">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">filled (direction: x)</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-filled"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="4"
                  :min-y="0"
                  :max-y="100"
                  :data="barData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">tinted</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-tinted"
                  bar-style="tinted"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="4"
                  :min-y="0"
                  :max-y="100"
                  :data="barData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">gradient (direction: y)</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-y"
                  direction="y"
                  bar-style="gradient"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="100"
                  :min-y="0"
                  :max-y="4"
                  :data="horizontalData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Connectors, Floating & Ranges">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">showConnectors</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-connectors"
                  show-connectors
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="4"
                  :min-y="0"
                  :max-y="100"
                  :data="barData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">floating</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-floating"
                  floating
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="4"
                  :min-y="0"
                  :max-y="100"
                  :data="barData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">negative + [min, max] range</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-range"
                  palette="teal"
                  :focus-index="1"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="4"
                  :min-y="-50"
                  :max-y="50"
                  :data="rangeData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            data-testid="btn-bar-dir-x"
            size="sm"
            :primary="direction === 'x'"
            :outline="direction !== 'x'"
            label="dir: x"
            @click="direction = 'x'"
          />
          <D1Button
            data-testid="btn-bar-dir-y"
            size="sm"
            :primary="direction === 'y'"
            :outline="direction !== 'y'"
            label="dir: y"
            @click="direction = 'y'"
          />
          <D1Button
            data-testid="btn-bar-toggle-style"
            size="sm"
            :primary="barStyle !== 'filled'"
            :outline="barStyle === 'filled'"
            :label="`barStyle: ${barStyle}`"
            @click="cycleBarStyle"
          />
          <D1Button
            data-testid="btn-bar-toggle-connectors"
            size="sm"
            :primary="showConnectors"
            :outline="!showConnectors"
            :label="`connectors: ${showConnectors ? 'ON' : 'OFF'}`"
            @click="showConnectors = !showConnectors"
          />
          <D1Button
            data-testid="btn-bar-toggle-floating"
            size="sm"
            :primary="floating"
            :outline="!floating"
            :label="`floating: ${floating ? 'ON' : 'OFF'}`"
            @click="floating = !floating"
          />
          <D1Button
            data-testid="btn-bar-labels-edge"
            size="sm"
            :primary="labelVisibility === 'edge'"
            :outline="labelVisibility !== 'edge'"
            label="labels: edge"
            @click="labelVisibility = labelVisibility === 'edge' ? 'all' : 'edge'"
          />
          <D1Button
            data-testid="btn-bar-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-bar-page__canvas">
          <div class="demo-chart-bar-page__plot">
            <D1ChartSeriesBar
              data-testid="demo-bar-interactive"
              :direction="direction"
              :bar-style="barStyle"
              :show-connectors="showConnectors"
              :floating="floating"
              :label-visibility="labelVisibility"
              :width="400"
              :height="180"
              :min-x="0"
              :max-x="direction === 'x' ? 4 : 100"
              :min-y="0"
              :max-y="direction === 'x' ? 100 : 4"
              :data="direction === 'x' ? barData : horizontalData"
            />
          </div>
        </DemoBox>
        <DemoValue data-testid="demo-bar-state" label="Props" :value="activeState"/>
      </D1Group>

      <D1Group label="Chart Context, Dark Mode, RTL & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Chart
              data-testid="demo-bar-chart"
              aria-label="Composed bar chart"
              :padding-x="16"
              :data="contextSeries"
              show-legend
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-bar-page__dark">
              <div class="demo-chart-bar-page__canvas">
                <span class="demo-chart-bar-page__label d1-font--labelSmall">Dark Mode</span>
                <div class="demo-chart-bar-page__plot">
                  <D1ChartSeriesBar
                    data-testid="demo-bar-dark"
                    :width="280"
                    :height="180"
                    :min-x="0"
                    :max-x="4"
                    :min-y="0"
                    :max-y="100"
                    :data="barData"
                  />
                </div>
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-bar-page__canvas">
                <span class="demo-chart-bar-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <div class="demo-chart-bar-page__plot">
                  <D1ChartSeriesBar
                    data-testid="demo-bar-rtl"
                    :width="280"
                    :height="180"
                    :min-x="0"
                    :max-x="4"
                    :min-y="0"
                    :max-y="100"
                    :data="barData"
                  />
                </div>
              </DemoBox>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-bar-page__canvas">
              <span class="demo-chart-bar-page__label d1-font--labelSmall">Standalone no viewBox</span>
              <div class="demo-chart-bar-page__plot">
                <D1ChartSeriesBar
                  data-testid="demo-bar-standalone"
                  show-connectors
                  :padding-x="15"
                  :min-x="0"
                  :max-x="100"
                  :min-y="0"
                  :max-y="100"
                  :data="[{ x: 0, y: 20 }, { x: 50, y: 60 }, { x: 100, y: 40 }]"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-bar-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartSeriesBar' : 'Mount ChartSeriesBar'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-bar-page__canvas">
          <div class="demo-chart-bar-page__plot">
            <D1ChartSeriesBar
              v-if="isMounted"
              data-testid="demo-bar-lifecycle"
              :width="320"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="barData"
            />
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-bar-page {
  &__canvas {
    display: flex;
    flex-direction: column;
    position: relative;
    min-width: 0;
    height: 180px;
    overflow: hidden;
  }

  &__plot {
    position: relative;
    flex: 1;
    min-height: 130px;
  }

  &__label {
    position: relative;
    z-index: 1;
    display: inline-block;
    @include ui.padding(ui.v('?sys.spacing.xs'));
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
