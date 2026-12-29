<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAxisDirection,
  ChartAxisInputItem,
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
  chartScatterClusterA,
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
const showSeriesBar = ref<boolean>(true)
const showSeriesScatter = ref<boolean>(true)
const useCustomAxisSlots = ref<boolean>(false)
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

const customAxisXItems: readonly ChartAxisInputItem[] = [
  { key: 'q1', label: 'Q1', labelSecondary: 'Start', position: '0%', priority: true },
  { key: 'q2', label: 'Q2', position: '33%' },
  { key: 'q3', label: 'Q3', position: '66%' },
  { key: 'q4', label: 'Q4', labelSecondary: 'End', position: '100%', priority: true }
]

const customAxisYItems: readonly ChartAxisInputItem[] = [
  { key: 'y0', label: 'Low', position: '100%' },
  { key: 'y50', label: 'Mid', position: '50%' },
  { key: 'y100', label: 'High', position: '0%' }
]

const recordEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload ?? null)
}

const onFocusEvent = (focusItem: ChartFocusItem | undefined): void => {
  recordEvent('focusChange', focusItem ?? null)
}

const onLegendSelect = (legendItem: ChartLegendItem): void => {
  recordEvent('legendSelect', legendItem)
  if (legendItem.name === 'ordersBar') {
    showSeriesBar.value = !showSeriesBar.value
  } else if (legendItem.name === 'peaksScatter') {
    showSeriesScatter.value = !showSeriesScatter.value
  }
}

const onResetPlayground = (): void => {
  showSeriesBar.value = true
  showSeriesScatter.value = true
  useCustomAxisSlots.value = false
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
  <D1Group label="All 6 Slots Composition (#default, #grid, #axisX, #axisY, #tooltip, #legend), Keyboard & Expose API">
    <DemoFlex>
      <D1Button
        data-testid="demo-chart-toggle-series"
        size="sm"
        :primary="showSeriesBar"
        :outline="!showSeriesBar"
        :label="showSeriesBar ? 'Hide Orders Bar' : 'Show Orders Bar'"
        @click="showSeriesBar = !showSeriesBar"
      />
      <D1Button
        data-testid="demo-chart-toggle-scatter"
        size="sm"
        :primary="showSeriesScatter"
        :outline="!showSeriesScatter"
        :label="showSeriesScatter ? 'Hide Peaks Scatter' : 'Show Peaks Scatter'"
        @click="showSeriesScatter = !showSeriesScatter"
      />
      <D1Button
        data-testid="demo-chart-toggle-axis-slots"
        size="sm"
        :primary="useCustomAxisSlots"
        :outline="!useCustomAxisSlots"
        :label="`#axisX/#axisY slots: ${useCustomAxisSlots ? 'Custom' : 'Auto'}`"
        @click="useCustomAxisSlots = !useCustomAxisSlots"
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
        :primary="isCompact"
        :outline="!isCompact"
        :label="`Compact: ${isCompact ? 'ON' : 'OFF'}`"
        @click="isCompact = !isCompact"
      />
      <D1Button
        data-testid="demo-chart-toggle-disabled"
        size="sm"
        :primary="isDisabled"
        :outline="!isDisabled"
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
        :primary="isGroupTooltip"
        :outline="!isGroupTooltip"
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
      <template v-if="useCustomAxisSlots" #axisX>
        <D1ChartAxis axis="x" :items="customAxisXItems"/>
      </template>
      <template v-if="useCustomAxisSlots" #axisY>
        <D1ChartAxis axis="y" :items="customAxisYItems"/>
      </template>
      <D1ChartSeriesBar
        v-if="showSeriesBar"
        name="ordersBar"
        label="Orders (click legend to toggle)"
        palette="indigo"
        bar-style="tinted"
        :data="chartMonthlyDataB"
      />
      <D1ChartSeriesLine
        name="revenueLine"
        label="Revenue"
        palette="emerald"
        area-style="soft"
        :data="activeLineData"
      />
      <D1ChartSeriesScatter
        v-if="showSeriesScatter"
        name="peaksScatter"
        label="Peaks (click legend to toggle)"
        palette="violet"
        shape="diamond"
        point-style="filled"
        :data="[
          { x: 2, y: 45678, size: 28 },
          { x: 7, y: 43210, size: 36 },
          { x: 11, y: 29000, size: 22 }
        ]"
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

  <D1Group label="Prop Precedence & Child *Attrs Forwarding">
    <D1Grid>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-composed-section__caption">
            Slot prop precedence: #grid overrides parent solid + baseline to dashed without baseline
          </div>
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
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="6">
        <DemoBox>
          <div class="d1-font--labelSmall demo-chart-composed-section__caption">
            Child *Attrs forwarding (chartGridAttrs, chartLegendAttrs, chartSeriesLineAttrs, chartSeriesBarAttrs, chartReferenceLineAttrs)
          </div>
          <D1Chart
            data-testid="demo-chart-child-attrs"
            aria-label="Chart with delegated child *Attrs props"
            show-legend
            :chart-grid-attrs="{ lineStyle: 'dotted', showBaseline: false }"
            :chart-legend-attrs="{ ariaLabel: 'Forwarded legend aria-label' }"
            :chart-series-line-attrs="{ curve: 'step', areaStyle: 'none', lineSize: 'lg' }"
            :chart-series-bar-attrs="{ barStyle: 'gradient', maxSize: 16 }"
            :chart-reference-line-attrs="{ lineStyle: 'solid' }"
            :data="[
              { name: 'barFwd', label: 'Bar', type: 'bar', palette: 'sky', data: chartCompactData },
              { name: 'lineFwd', label: 'Line', type: 'line', palette: 'emerald', data: chartCompactData },
              { name: 'refFwd', label: 'Target', type: 'reference', palette: 'amber', data: [{ x: 1, y: 13000, label: 'Target' }] }
            ]"
          />
        </DemoBox>
      </D1GridItem>
    </D1Grid>
  </D1Group>

  <D1Group label="Standalone Sub-Components via Props (Outside D1Chart)">
    <D1Grid>
      <D1GridItem base="12" md="3">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartGrid
            data-testid="demo-chart-standalone-grid"
            :width="260"
            :height="190"
            :tick-count-x="4"
            :tick-count-y="4"
            line-style="dashed"
          />
          <D1ChartSeriesLine
            data-testid="demo-chart-standalone-line"
            name="standaloneLine"
            palette="emerald"
            :width="260"
            :height="190"
            :data="chartCompactData"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartGrid
            :width="260"
            :height="190"
            :tick-count-x="4"
            :tick-count-y="4"
          />
          <D1ChartSeriesBar
            data-testid="demo-chart-standalone-bar"
            name="standaloneBar"
            palette="indigo"
            :width="260"
            :height="190"
            :data="chartCompactData"
          />
          <D1ChartReferenceLine
            data-testid="demo-chart-standalone-reference-line"
            name="standaloneReference"
            palette="amber"
            :width="260"
            :height="190"
            :data="chartReferenceLineData"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
        <DemoBox class="demo-chart-composed-section__standalone">
          <D1ChartGrid
            :width="260"
            :height="190"
            :tick-count-x="4"
            :tick-count-y="4"
            line-style="dotted"
          />
          <D1ChartSeriesScatter
            data-testid="demo-chart-standalone-scatter"
            name="standaloneScatter"
            palette="teal"
            point-style="tinted"
            :width="260"
            :height="190"
            :min-x="0"
            :max-x="100"
            :min-y="0"
            :max-y="100"
            :data="chartScatterClusterA"
          />
        </DemoBox>
      </D1GridItem>
      <D1GridItem base="12" md="3">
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
            :x="120"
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
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-composed-section {
  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__standalone {
    position: relative;
    height: 220px;
    overflow: hidden;
  }
}
</style>
