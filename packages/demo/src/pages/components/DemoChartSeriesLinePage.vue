<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAreaStyle,
  ChartDataList,
  ChartLineCurve,
  ChartLineStyle,
  ChartSeriesList,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const lineData: ChartDataList = [
  { x: 0, y: 20 },
  { x: 5, y: 82 },
  { x: 10, y: 52 }
]

const contextSeries: ChartSeriesList = [
  { name: 'revenue', label: 'Revenue', type: 'line', palette: 'blue', data: lineData }
]

const curveOptions: readonly ChartLineCurve[] = ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter']
const areaStyleOptions: readonly ChartAreaStyle[] = ['gradient', 'soft', 'tinted', 'filled', 'none']

const curve = ref<ChartLineCurve>('smooth')
const lineStyle = ref<ChartLineStyle>('solid')
const lineSize = ref<'sm' | 'md' | 'lg' | 'xl'>('md')
const areaStyle = ref<ChartAreaStyle>('gradient')
const showLine = ref<boolean>(true)
const pointVisibility = ref<ChartVisibilityMode>('all')
const isMounted = ref<boolean>(true)

const activeState = computed(() => ({
  curve: curve.value,
  lineStyle: lineStyle.value,
  lineSize: lineSize.value,
  areaStyle: areaStyle.value,
  showLine: showLine.value,
  pointVisibility: pointVisibility.value
}))

const cycleCurve = (): void => {
  const nextIndex = (curveOptions.indexOf(curve.value) + 1) % curveOptions.length
  curve.value = curveOptions[nextIndex]
}

const cycleAreaStyle = (): void => {
  const nextIndex = (areaStyleOptions.indexOf(areaStyle.value) + 1) % areaStyleOptions.length
  areaStyle.value = areaStyleOptions[nextIndex]
}

const resetInteractive = (): void => {
  curve.value = 'smooth'
  lineStyle.value = 'solid'
  lineSize.value = 'md'
  areaStyle.value = 'gradient'
  showLine.value = true
  pointVisibility.value = 'all'
}
</script>

<template>
  <D1Page label="ChartSeriesLine">
    <D1Section description="SVG line chart series with Bezier/linear/stepped curves, orthogonal area fill styles, line visibility, line styles/sizes, markers, labels, and empty placeholder">
      <D1Group label="Curves, Area Styles & Line Visibility">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-line-page__canvas">
              <span class="demo-chart-line-page__label d1-font--labelSmall">smooth + gradient</span>
              <div class="demo-chart-line-page__plot">
                <D1ChartSeriesLine
                  data-testid="demo-line-smooth"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="10"
                  :min-y="0"
                  :max-y="100"
                  :data="lineData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-line-page__canvas">
              <span class="demo-chart-line-page__label d1-font--labelSmall">step + dashed + lg</span>
              <div class="demo-chart-line-page__plot">
                <D1ChartSeriesLine
                  data-testid="demo-line-linear"
                  curve="step"
                  line-style="dashed"
                  line-size="lg"
                  area-style="none"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="10"
                  :min-y="0"
                  :max-y="100"
                  :data="lineData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-line-page__canvas">
              <span class="demo-chart-line-page__label d1-font--labelSmall">paletteGradient + focus</span>
              <div class="demo-chart-line-page__plot">
                <D1ChartSeriesLine
                  data-testid="demo-line-gradient"
                  :palette-gradient="['blue', 'teal']"
                  :focus-index="1"
                  :width="280"
                  :height="180"
                  :min-x="0"
                  :max-x="10"
                  :min-y="0"
                  :max-y="100"
                  :data="lineData"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls">
        <DemoFlex>
          <D1Button
            data-testid="btn-line-curve"
            size="sm"
            :primary="curve !== 'smooth'"
            :outline="curve === 'smooth'"
            :label="`curve: ${curve}`"
            @click="cycleCurve"
          />
          <D1Button
            data-testid="btn-line-style"
            size="sm"
            outline
            :label="`style: ${lineStyle}`"
            @click="lineStyle = lineStyle === 'solid' ? 'dashed' : lineStyle === 'dashed' ? 'dotted' : 'solid'"
          />
          <D1Button
            data-testid="btn-line-area"
            size="sm"
            :primary="areaStyle !== 'none'"
            :outline="areaStyle === 'none'"
            :label="`areaStyle: ${areaStyle}`"
            @click="cycleAreaStyle"
          />
          <D1Button
            data-testid="btn-line-show-line"
            size="sm"
            :primary="showLine"
            :outline="!showLine"
            :label="`line: ${showLine ? 'ON' : 'OFF'}`"
            @click="showLine = !showLine"
          />
          <D1Button
            data-testid="btn-line-points"
            size="sm"
            :primary="pointVisibility === 'edge'"
            :outline="pointVisibility !== 'edge'"
            :label="`points: ${pointVisibility}`"
            @click="pointVisibility = pointVisibility === 'all' ? 'edge' : 'all'"
          />
          <D1Button
            data-testid="btn-line-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-line-page__canvas">
          <div class="demo-chart-line-page__plot">
            <D1ChartSeriesLine
              data-testid="demo-line-interactive"
              :curve="curve"
              :line-style="lineStyle"
              :line-size="lineSize"
              :area-style="areaStyle"
              :show-line="showLine"
              :point-visibility="pointVisibility"
              :width="400"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="lineData"
            />
          </div>
        </DemoBox>
        <DemoValue data-testid="demo-line-state" label="Props" :value="activeState"/>
      </D1Group>

      <D1Group label="Chart Context, Dark Mode, RTL, Empty & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Chart
              data-testid="demo-line-chart"
              aria-label="Composed line chart"
              :data="contextSeries"
              show-legend
            />
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-line-page__dark">
              <div class="demo-chart-line-page__canvas">
                <span class="demo-chart-line-page__label d1-font--labelSmall">Dark Mode</span>
                <div class="demo-chart-line-page__plot">
                  <D1ChartSeriesLine
                    data-testid="demo-line-dark"
                    :width="280"
                    :height="180"
                    :min-x="0"
                    :max-x="10"
                    :min-y="0"
                    :max-y="100"
                    :data="lineData"
                  />
                </div>
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-line-page__canvas">
                <span class="demo-chart-line-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <div class="demo-chart-line-page__plot">
                  <D1ChartSeriesLine
                    data-testid="demo-line-rtl"
                    :width="280"
                    :height="180"
                    :min-x="0"
                    :max-x="10"
                    :min-y="0"
                    :max-y="100"
                    :data="lineData"
                  />
                </div>
              </DemoBox>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-line-page__canvas">
              <span class="demo-chart-line-page__label d1-font--labelSmall">Empty data placeholder</span>
              <div class="demo-chart-line-page__plot">
                <D1ChartSeriesLine
                  data-testid="demo-line-empty"
                  :width="280"
                  :height="180"
                  :data="[]"
                />
              </div>
            </DemoBox>
          </D1GridItem>
        </D1Grid>
        <DemoFlex align="center">
          <D1Button
            data-testid="btn-line-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartSeriesLine' : 'Mount ChartSeriesLine'"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
        <DemoBox class="demo-chart-line-page__canvas">
          <div class="demo-chart-line-page__plot">
            <D1ChartSeriesLine
              v-if="isMounted"
              data-testid="demo-line-lifecycle"
              :width="320"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="lineData"
            />
          </div>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-line-page {
  &__canvas {
    display: flex;
    flex-direction: column;
    position: relative;
    min-width: 0;
    height: 180px;
    overflow: visible;
  }

  &__plot {
    position: relative;
    flex: 1;
    min-height: 120px;
    margin-inline: 16px;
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
