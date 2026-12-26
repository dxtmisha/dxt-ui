<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type {
  ChartGridLineList,
  ChartLineStyle,
  ChartSeriesList,
  ChartVisibilityAxis
} from '@dxtmisha/constructor/Chart'
import { chartCompactData } from '../../media/chart/chartDemoData'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const visibilityOptions: readonly ChartVisibilityAxis[] = ['all', 'x', 'y', 'none']
const lineStyleOptions: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const tickCountXOptions: readonly number[] = [0, 2, 4, 8]
const tickCountYOptions: readonly number[] = [0, 2, 4, 6]
const resolutionOptions: readonly number[] = [1, 2, 4]
const paddingXOptions: readonly number[] = [0, 8, 16]
const paddingYOptions: readonly number[] = [0, 8]
const paddingTopOptions: readonly number[] = [0, 6, 12]

const customGridLines: ChartGridLineList = [
  { name: 'zero', x: 0, y: 0 },
  { name: 'negative', x: -25, y: -50 },
  { name: 'hidden', x: 25, y: 50, line: false },
  { name: 'target', x: 40, y: 75 }
]

const centerGridLines: ChartGridLineList = [
  { name: 'center', x: 50, y: 50 }
]

const contextSeries: ChartSeriesList = [
  {
    name: 'revenue',
    label: 'Revenue',
    palette: 'blue',
    data: chartCompactData
  }
]

const gridVisibility = ref<ChartVisibilityAxis>('all')
const lineStyle = ref<ChartLineStyle>('solid')
const showBaseline = ref<boolean>(true)
const tickCountX = ref<number>(4)
const tickCountY = ref<number>(4)
const resolution = ref<number>(2)
const paddingX = ref<number>(0)
const paddingY = ref<number>(0)
const paddingTop = ref<number>(0)
const stackedX = ref<boolean>(false)
const stackedY = ref<boolean>(false)
const useCustomGridLines = ref<boolean>(false)
const isMounted = ref<boolean>(true)

const interactiveWrapperRef = ref<HTMLElement | null>(null)
const domMetrics = ref<{
  lineCount: number
  viewBox: string | null
  strokeWidth: string | null
  ariaHidden: string | null
  classes: string
}>({
  lineCount: 0,
  viewBox: null,
  strokeWidth: null,
  ariaHidden: null,
  classes: ''
})

const activeInteractiveState = computed(() => ({
  gridVisibility: gridVisibility.value,
  lineStyle: lineStyle.value,
  showBaseline: showBaseline.value,
  tickCountX: tickCountX.value,
  tickCountY: tickCountY.value,
  resolution: resolution.value,
  paddingX: paddingX.value,
  paddingY: paddingY.value,
  paddingTop: paddingTop.value,
  stackedX: stackedX.value,
  stackedY: stackedY.value,
  useCustomGridLines: useCustomGridLines.value
}))

const updateDomMetrics = async (): Promise<void> => {
  await nextTick()
  const root = interactiveWrapperRef.value?.querySelector<HTMLElement>('.d1-chartGrid')
  const svg = root?.querySelector<SVGSVGElement>('svg')
  const firstLine = root?.querySelector<SVGLineElement>('line')

  domMetrics.value = {
    lineCount: root?.querySelectorAll('line').length ?? 0,
    viewBox: svg?.getAttribute('viewBox') ?? null,
    strokeWidth: firstLine?.getAttribute('stroke-width') ?? null,
    ariaHidden: root?.getAttribute('aria-hidden') ?? null,
    classes: root?.className ?? ''
  }
}

const resetInteractive = (): void => {
  gridVisibility.value = 'all'
  lineStyle.value = 'solid'
  showBaseline.value = true
  tickCountX.value = 4
  tickCountY.value = 4
  resolution.value = 2
  paddingX.value = 0
  paddingY.value = 0
  paddingTop.value = 0
  stackedX.value = false
  stackedY.value = false
  useCustomGridLines.value = false
}

watch(activeInteractiveState, updateDomMetrics, { immediate: true, deep: true })
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ChartGrid">
    <D1Section description="Decorative SVG grid layer supporting standalone scale props, inherited Chart context, axis visibility, line styles, and baseline border">
      <D1Group label="Baseline & Standalone Rendering">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-grid-page__canvas">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Default standalone (no width/height, viewBox omitted)</span>
              <D1ChartGrid
                data-testid="demo-grid-baseline"
                :tick-count-x="4"
                :tick-count-y="4"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-grid-page__canvas">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">width=400, height=180, resolution=2</span>
              <D1ChartGrid
                data-testid="demo-grid-explicit-size"
                :width="400"
                :height="180"
                :resolution="2"
                :tick-count-x="5"
                :tick-count-y="4"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Grid Visibility (gridVisibility)">
        <D1Grid>
          <D1GridItem
            v-for="mode in visibilityOptions"
            :key="mode"
            base="12"
            md="3"
          >
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">gridVisibility: {{ mode }}</span>
              <D1ChartGrid
                :data-testid="`demo-grid-visibility-${mode}`"
                :grid-visibility="mode"
                :tick-count-x="4"
                :tick-count-y="4"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Line Styles & Baseline (lineStyle × showBaseline)">
        <D1Grid>
          <D1GridItem
            v-for="style in lineStyleOptions"
            :key="`baseline-true-${style}`"
            base="12"
            md="4"
          >
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">{{ style }} + showBaseline: true</span>
              <D1ChartGrid
                :data-testid="`demo-grid-style-${style}-baseline-true`"
                :line-style="style"
                :show-baseline="true"
                :tick-count-x="4"
                :tick-count-y="4"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem
            v-for="style in lineStyleOptions"
            :key="`baseline-false-${style}`"
            base="12"
            md="4"
          >
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">{{ style }} + showBaseline: false</span>
              <D1ChartGrid
                :data-testid="`demo-grid-style-${style}-baseline-false`"
                :line-style="style"
                :show-baseline="false"
                :tick-count-x="4"
                :tick-count-y="4"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Interactive Controls & Live DOM Inspection">
        <DemoFlex>
          <D1Button
            v-for="mode in visibilityOptions"
            :key="`btn-vis-${mode}`"
            :data-testid="`btn-grid-visibility-${mode}`"
            size="sm"
            :primary="gridVisibility === mode"
            :outline="gridVisibility !== mode"
            :label="`vis: ${mode}`"
            @click="gridVisibility = mode"
          />
          <D1Button
            v-for="style in lineStyleOptions"
            :key="`btn-style-${style}`"
            :data-testid="`btn-grid-style-${style}`"
            size="sm"
            :primary="lineStyle === style"
            :outline="lineStyle !== style"
            :label="`style: ${style}`"
            @click="lineStyle = style"
          />
          <D1Button
            data-testid="btn-grid-toggle-baseline"
            size="sm"
            :primary="showBaseline"
            :outline="!showBaseline"
            :label="`baseline: ${showBaseline ? 'ON' : 'OFF'}`"
            @click="showBaseline = !showBaseline"
          />
          <D1Button
            data-testid="btn-grid-toggle-custom"
            size="sm"
            :primary="useCustomGridLines"
            :outline="!useCustomGridLines"
            :label="`customLines: ${useCustomGridLines ? 'ON' : 'OFF'}`"
            @click="useCustomGridLines = !useCustomGridLines"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="count in tickCountXOptions"
            :key="`btn-tx-${count}`"
            :data-testid="`btn-grid-tick-x-${count}`"
            size="sm"
            :primary="tickCountX === count"
            :outline="tickCountX !== count"
            :label="`tickX: ${count}`"
            @click="tickCountX = count"
          />
          <D1Button
            v-for="count in tickCountYOptions"
            :key="`btn-ty-${count}`"
            :data-testid="`btn-grid-tick-y-${count}`"
            size="sm"
            :primary="tickCountY === count"
            :outline="tickCountY !== count"
            :label="`tickY: ${count}`"
            @click="tickCountY = count"
          />
          <D1Button
            v-for="value in resolutionOptions"
            :key="`btn-res-${value}`"
            :data-testid="`btn-grid-res-${value}`"
            size="sm"
            :primary="resolution === value"
            :outline="resolution !== value"
            :label="`res: ${value}`"
            @click="resolution = value"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="value in paddingXOptions"
            :key="`btn-px-${value}`"
            :data-testid="`btn-grid-px-${value}`"
            size="sm"
            :primary="paddingX === value"
            :outline="paddingX !== value"
            :label="`padX: ${value}`"
            @click="paddingX = value"
          />
          <D1Button
            v-for="value in paddingYOptions"
            :key="`btn-py-${value}`"
            :data-testid="`btn-grid-py-${value}`"
            size="sm"
            :primary="paddingY === value"
            :outline="paddingY !== value"
            :label="`padY: ${value}`"
            @click="paddingY = value"
          />
          <D1Button
            v-for="value in paddingTopOptions"
            :key="`btn-pt-${value}`"
            :data-testid="`btn-grid-pt-${value}`"
            size="sm"
            :primary="paddingTop === value"
            :outline="paddingTop !== value"
            :label="`padTop: ${value}`"
            @click="paddingTop = value"
          />
          <D1Button
            data-testid="btn-grid-stacked-x"
            size="sm"
            :primary="stackedX"
            :outline="!stackedX"
            :label="`stackedX: ${stackedX ? 'ON' : 'OFF'}`"
            @click="stackedX = !stackedX"
          />
          <D1Button
            data-testid="btn-grid-stacked-y"
            size="sm"
            :primary="stackedY"
            :outline="!stackedY"
            :label="`stackedY: ${stackedY ? 'ON' : 'OFF'}`"
            @click="stackedY = !stackedY"
          />
          <D1Button
            data-testid="btn-grid-reset"
            size="sm"
            outline
            label="Reset"
            @click="resetInteractive"
          />
        </DemoFlex>

        <div
          ref="interactiveWrapperRef"
          class="demo-chart-grid-page__canvas demo-chart-grid-page__interactive"
        >
          <D1ChartGrid
            data-testid="demo-grid-interactive"
            :width="400"
            :height="200"
            :resolution="resolution"
            :grid-visibility="gridVisibility"
            :line-style="lineStyle"
            :show-baseline="showBaseline"
            :tick-count-x="tickCountX"
            :tick-count-y="tickCountY"
            :padding-x="paddingX"
            :padding-y="paddingY"
            :padding-top="paddingTop"
            :stacked-x="stackedX"
            :stacked-y="stackedY"
            :min-x="useCustomGridLines ? -50 : 0"
            :max-x="useCustomGridLines ? 50 : 100"
            :min-y="useCustomGridLines ? -100 : 0"
            :max-y="useCustomGridLines ? 100 : 100"
            :grid-lines="useCustomGridLines ? customGridLines : undefined"
          />
        </div>

        <DemoValue data-testid="demo-grid-interactive-state" label="Props" :value="activeInteractiveState"/>
        <DemoValue data-testid="demo-grid-interactive-dom" label="Observed DOM" :value="domMetrics"/>
      </D1Group>

      <D1Group label="Custom gridLines, Negative Bounds & Paddings">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">custom gridLines (with 0, negative, line: false)</span>
              <D1ChartGrid
                data-testid="demo-grid-custom-lines"
                :grid-lines="customGridLines"
                :min-x="-50"
                :max-x="50"
                :min-y="-100"
                :max-y="100"
                :tick-count-x="0"
                :tick-count-y="0"
                line-style="dashed"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">paddingX=10, paddingY=0, paddingTop=6</span>
              <D1ChartGrid
                data-testid="demo-grid-padding"
                :width="400"
                :height="180"
                :padding-x="10"
                :padding-y="0"
                :padding-top="6"
                :tick-count-x="5"
                :tick-count-y="5"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">paddingY=8, paddingTop=6 (y1=20%, y2=92%)</span>
              <D1ChartGrid
                data-testid="demo-grid-padding-y"
                :min-x="0"
                :max-x="100"
                :min-y="0"
                :max-y="100"
                :padding-y="8"
                :padding-top="6"
                :tick-count-x="3"
                :tick-count-y="3"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Chart Context Integration & Slot Override">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Chart
              data-testid="demo-grid-chart-context"
              aria-label="Chart with built-in dashed grid"
              :data="contextSeries"
              grid-line-style="dashed"
              grid-visibility="all"
              show-baseline
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Chart
              data-testid="demo-grid-chart-inherit"
              aria-label="Chart with slot grid inheriting parent dashed lineStyle"
              :data="contextSeries"
              grid-line-style="dashed"
              grid-visibility="all"
              show-baseline
            >
              <template #grid>
                <D1ChartGrid data-testid="demo-grid-slot-inherit"/>
              </template>
            </D1Chart>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Chart
              data-testid="demo-grid-chart-override"
              aria-label="Chart with slot grid overriding parent props"
              :data="contextSeries"
              grid-line-style="solid"
              show-baseline
            >
              <template #grid>
                <D1ChartGrid
                  data-testid="demo-grid-slot-override"
                  grid-visibility="y"
                  line-style="dotted"
                  :show-baseline="false"
                />
              </template>
            </D1Chart>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Responsive Containers, Dark Mode & RTL">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Wide (md=6)</span>
              <D1ChartGrid data-testid="demo-grid-wide" :tick-count-x="5" :tick-count-y="4"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Medium (md=4)</span>
              <D1ChartGrid data-testid="demo-grid-medium" :tick-count-x="4" :tick-count-y="4" line-style="dashed"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="2">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Narrow (md=2)</span>
              <D1ChartGrid data-testid="demo-grid-narrow" :tick-count-x="3" :tick-count-y="3" line-style="dotted"/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div class="d1-dark d1-main demo-chart-grid-page__dark">
              <div class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
                <span class="demo-chart-grid-page__label d1-font--labelSmall">Dark Mode</span>
                <D1ChartGrid
                  data-testid="demo-grid-dark"
                  :tick-count-x="4"
                  :tick-count-y="4"
                  line-style="dashed"
                  show-baseline
                />
              </div>
            </div>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <div dir="rtl">
              <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
                <span class="demo-chart-grid-page__label d1-font--labelSmall">RTL (dir="rtl")</span>
                <D1ChartGrid
                  data-testid="demo-grid-rtl"
                  :padding-x="10"
                  :tick-count-x="4"
                  :tick-count-y="4"
                  line-style="dotted"
                  show-baseline
                />
              </DemoBox>
            </div>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="Boundaries & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Equal bounds (50..50)</span>
              <D1ChartGrid
                data-testid="demo-grid-equal-bounds"
                :min-x="50"
                :max-x="50"
                :min-y="50"
                :max-y="50"
                :tick-count-x="0"
                :tick-count-y="0"
                :grid-lines="centerGridLines"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Empty (tickCount=0)</span>
              <D1ChartGrid
                data-testid="demo-grid-empty"
                :tick-count-x="0"
                :tick-count-y="0"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Single tick (tickCount=1 → 0 lines)</span>
              <D1ChartGrid
                data-testid="demo-grid-single-tick"
                :tick-count-x="1"
                :tick-count-y="1"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Invalid resolution (0 → 1)</span>
              <D1ChartGrid
                data-testid="demo-grid-invalid-resolution"
                :width="300"
                :height="150"
                :resolution="0"
                :tick-count-x="4"
                :tick-count-y="3"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Extreme paddingX=50 (unique keys)</span>
              <D1ChartGrid
                data-testid="demo-grid-padding-50"
                :padding-x="50"
                :tick-count-x="5"
                :tick-count-y="0"
              />
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
              <span class="demo-chart-grid-page__label d1-font--labelSmall">Dense ticks (16 × 10)</span>
              <D1ChartGrid
                data-testid="demo-grid-dense"
                :tick-count-x="16"
                :tick-count-y="10"
              />
            </DemoBox>
          </D1GridItem>
        </D1Grid>

        <DemoFlex align="center">
          <D1Button
            data-testid="btn-grid-toggle-mount"
            size="sm"
            outline
            :label="isMounted ? 'Unmount ChartGrid' : 'Mount ChartGrid'"
            @click="isMounted = !isMounted"
          />
          <DemoValue data-testid="demo-grid-mounted-state" label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <DemoBox class="demo-chart-grid-page__canvas demo-chart-grid-page__canvas--compact">
          <D1ChartGrid
            v-if="isMounted"
            data-testid="demo-grid-lifecycle"
            :tick-count-x="4"
            :tick-count-y="4"
            line-style="dashed"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-grid-page {
  &__canvas {
    position: relative;
    min-width: 0;
    height: 180px;
    overflow: hidden;

    &--compact {
      height: 140px;
    }
  }

  &__interactive {
    border-style: solid;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'));
    @include ui.borderOpacity(ui.v('?sys.opacity.border'));
    border-radius: ui.v('?sys.rounded.sm');
  }

  &__label {
    position: relative;
    z-index: 1;
    display: inline-block;
    @include ui.padding(ui.v('?sys.spacing.xs'));
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }

  &__dark {
    @include ui.padding(ui.v('?sys.spacing.md'));
    border-radius: ui.v('?sys.rounded.sm');
  }
}
</style>
