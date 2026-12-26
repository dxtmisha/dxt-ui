<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartExpose,
  ChartFocusItem,
  ChartLegendItem,
  ChartLineStyle
} from '@dxtmisha/constructor/Chart'
import { useDemoEvent } from '../../composables/useDemoEvent'
import {
  chartCompactData,
  chartGridLinesFull,
  chartMonthlyDataA,
  chartMonthlyDataB,
  chartMonthlyDataUpdated,
  chartReferenceLineData,
  chartStandaloneLegendItems,
  chartStandaloneTooltipItems
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'
import DemoFlex from '../DemoFlex.vue'
import DemoValue from '../DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const exposeOutput = ref<string>('No expose action executed yet')

const chartRef = ref<ChartExpose | null>(null)
const showSeriesB = ref<boolean>(true)
const direction = ref<ChartAxisDirection>('x')
const isCompact = ref<boolean>(false)
const isDisabled = ref<boolean>(false)
const gridLineStyle = ref<ChartLineStyle>('solid')
const gridLineStyles: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const isGroupTooltip = ref<boolean>(true)
const useUpdatedData = ref<boolean>(false)

const activeLineData = computed(() => (
  useUpdatedData.value ? chartMonthlyDataUpdated : chartMonthlyDataA
))

const recordEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload ?? null)
}

const onFocusEvent = (focusItem: ChartFocusItem | undefined): void => {
  recordEvent('focusChange', focusItem ?? null)
}

const onLegendSelect = (legendItem: ChartLegendItem): void => {
  recordEvent('legendSelect', legendItem)
}

const onResetPlayground = (): void => {
  showSeriesB.value = true
  direction.value = 'x'
  isCompact.value = false
  isDisabled.value = false
  gridLineStyle.value = 'solid'
  isGroupTooltip.value = true
  useUpdatedData.value = false
  chartRef.value?.clearFocus()
  exposeOutput.value = 'Playground reset'
}

const onUpdateSize = (): void => {
  chartRef.value?.updateSize()
  exposeOutput.value = 'updateSize() called'
}

const onUpdateOverlap = (): void => {
  chartRef.value?.updateOverlap()
  exposeOutput.value = 'updateOverlap() called'
}

const onReadFocus = (): void => {
  exposeOutput.value = `getFocus(): ${JSON.stringify(chartRef.value?.getFocus() ?? null)}`
}

const onClearFocus = (): void => {
  chartRef.value?.clearFocus()
  exposeOutput.value = 'clearFocus() called'
}
</script>

<template>
  <D1Group label="Interactive Slot Composition (provide/inject), Keyboard & Expose API">
    <DemoFlex>
      <D1Button
        data-testid="demo-chart-toggle-series"
        size="sm"
        outline
        :label="showSeriesB ? 'Hide Orders Bar' : 'Show Orders Bar'"
        @click="showSeriesB = !showSeriesB"
      />
      <D1Button
        data-testid="demo-chart-toggle-direction"
        size="sm"
        outline
        :label="`Direction: ${direction}`"
        @click="direction = direction === 'x' ? 'y' : 'x'"
      />
      <D1Button
        data-testid="demo-chart-toggle-compact"
        size="sm"
        outline
        :label="`Compact: ${isCompact ? 'ON' : 'OFF'}`"
        @click="isCompact = !isCompact"
      />
      <D1Button
        data-testid="demo-chart-toggle-disabled"
        size="sm"
        outline
        :label="`Disabled: ${isDisabled ? 'ON' : 'OFF'}`"
        @click="isDisabled = !isDisabled"
      />
      <D1Button
        data-testid="demo-chart-toggle-grid-line-style"
        size="sm"
        outline
        :label="`Grid Line: ${gridLineStyle}`"
        @click="gridLineStyle = gridLineStyles[(gridLineStyles.indexOf(gridLineStyle) + 1) % gridLineStyles.length]"
      />
      <D1Button
        data-testid="demo-chart-toggle-group-tooltip"
        size="sm"
        outline
        :label="`Group Tooltip: ${isGroupTooltip ? 'ON' : 'OFF'}`"
        @click="isGroupTooltip = !isGroupTooltip"
      />
      <D1Button
        data-testid="demo-chart-toggle-data"
        size="sm"
        outline
        :label="useUpdatedData ? 'Restore Data' : 'Update Data'"
        @click="useUpdatedData = !useUpdatedData"
      />
      <D1Button
        data-testid="demo-chart-reset"
        size="sm"
        outline
        label="Reset"
        @click="onResetPlayground"
      />
    </DemoFlex>
    <DemoFlex>
      <D1Button
        data-testid="demo-chart-expose-update-size"
        size="sm"
        outline
        label="updateSize()"
        @click="onUpdateSize"
      />
      <D1Button
        data-testid="demo-chart-expose-update-overlap"
        size="sm"
        outline
        label="updateOverlap()"
        @click="onUpdateOverlap"
      />
      <D1Button
        data-testid="demo-chart-expose-get-focus"
        size="sm"
        outline
        label="getFocus()"
        @click="onReadFocus"
      />
      <D1Button
        data-testid="demo-chart-expose-clear-focus"
        size="sm"
        outline
        label="clearFocus()"
        @click="onClearFocus"
      />
    </DemoFlex>
    <D1Chart
      ref="chartRef"
      data-testid="demo-chart-composed"
      aria-label="Slot-composed interactive chart. Focus canvas and use arrow keys, Home, End, Escape."
      :direction="direction"
      :compact="isCompact"
      :disabled="isDisabled"
      :grid-line-style="gridLineStyle"
      :group-tooltip="isGroupTooltip"
      :grid-lines="chartGridLinesFull"
      :tick-count-x="0"
      show-legend
      @focus-change="onFocusEvent"
      @legend-select="onLegendSelect"
    >
      <template #grid>
        <D1ChartGrid :line-style="gridLineStyle"/>
      </template>
      <D1ChartSeriesBar
        v-if="showSeriesB"
        name="ordersBar"
        label="Orders"
        palette="indigo"
        :data="chartMonthlyDataB"
      />
      <D1ChartSeriesLine
        name="revenueLine"
        label="Revenue"
        palette="emerald"
        :data="activeLineData"
      />
      <D1ChartReferenceLine
        name="targetLine"
        label="Target"
        palette="amber"
        :data="chartReferenceLineData"
      />
      <template #tooltip>
        <D1ChartTooltip>
          <template #item="{ item }">
            <span class="d1-font--labelMedium">{{ item.seriesLabel }}: {{ item.label }}</span>
          </template>
        </D1ChartTooltip>
      </template>
      <template #legend>
        <D1ChartLegend
          aria-label="Composed chart series legend"
          @select="onLegendSelect"
        />
      </template>
    </D1Chart>
    <DemoValue data-testid="demo-chart-event-name" label="Last Event" :value="eventName"/>
    <DemoValue data-testid="demo-chart-event-payload" label="Event Payload" :value="eventPayload"/>
    <DemoValue data-testid="demo-chart-expose-output" label="Expose Output" :value="exposeOutput"/>
  </D1Group>

  <D1Group label="Prop Precedence Over Injected Context">
    <D1Chart
      data-testid="demo-chart-prop-override"
      aria-label="Chart with child grid overriding solid grid context to dashed without bottom border"
      :data="[{ name: 'override', label: 'Revenue', palette: 'blue', data: chartCompactData }]"
      grid-line-style="solid"
      show-baseline
    >
      <template #grid>
        <D1ChartGrid line-style="dashed" :show-baseline="false"/>
      </template>
    </D1Chart>
  </D1Group>

  <D1Group label="Standalone Sub-Components via Props (Outside D1Chart)">
    <D1Grid>
      <D1GridItem base="12" md="4">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartGrid
            data-testid="demo-chart-standalone-grid"
            :width="320"
            :height="200"
            :tick-count-x="4"
            :tick-count-y="4"
            line-style="dashed"
          />
          <D1ChartSeriesLine
            data-testid="demo-chart-standalone-line"
            name="standaloneLine"
            palette="emerald"
            :width="320"
            :height="200"
            :data="chartCompactData"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartGrid
            :width="320"
            :height="200"
            :tick-count-x="4"
            :tick-count-y="4"
          />
          <D1ChartSeriesBar
            data-testid="demo-chart-standalone-bar"
            name="standaloneBar"
            palette="indigo"
            :width="320"
            :height="200"
            :data="chartCompactData"
          />
          <D1ChartReferenceLine
            data-testid="demo-chart-standalone-reference-line"
            name="standaloneReference"
            palette="amber"
            :width="320"
            :height="200"
            :data="chartReferenceLineData"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="4">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartAxis
            data-testid="demo-chart-standalone-axis-x"
            axis="x"
            :items="[
              { key: 'a', label: 'Q1', position: '0%' },
              { key: 'b', label: 'Q2', position: '50%' },
              { key: 'c', label: 'Q3', position: '100%' }
            ]"
          />
          <D1ChartTooltip
            data-testid="demo-chart-standalone-tooltip"
            open
            :x="140"
            :y="150"
            :items="chartStandaloneTooltipItems"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
    <DemoBox>
      <D1ChartLegend
        data-testid="demo-chart-standalone-legend"
        aria-label="Standalone legend"
        :items="chartStandaloneLegendItems"
        @select="onLegendSelect"
      />
    </DemoBox>
  </D1Group>
</template>

<style lang="scss">
.demo-chart-composed-section {
  &__standalone {
    position: relative;
    height: 220px;
    overflow: hidden;
  }
}
</style>
