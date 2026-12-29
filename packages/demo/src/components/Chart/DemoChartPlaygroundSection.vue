<script setup lang="ts">
import { computed, ref } from 'vue'
import type {
  ChartAreaStyle,
  ChartAxisDirection,
  ChartBarStyle,
  ChartDataList,
  ChartExpose,
  ChartFocusItem,
  ChartLegendItem,
  ChartLineCurve,
  ChartLineSize,
  ChartLineStyle,
  ChartScatterPointShape,
  ChartScatterPointStyle,
  ChartSeriesList,
  ChartSeriesType,
  ChartVisibilityAxis,
  ChartVisibilityMode
} from '@dxtmisha/constructor/Chart'
import { useDemoEvent } from '../../composables/useDemoEvent'
import {
  chartGridLinesFull,
  chartHorizontalStackedA,
  chartHorizontalStackedB,
  chartMonthlyDataA,
  chartMonthlyDataC,
  chartMultiSeries,
  chartReferenceLineData,
  chartScatterClusterA,
  chartScatterClusterB,
  chartSeriesPrimary
} from '../../media/chart/chartDemoData'

import DemoBox from '../DemoBox.vue'
import DemoFlex from '../DemoFlex.vue'
import DemoValue from '../DemoValue.vue'

type DatasetPreset =
  | 'singleLine'
  | 'multiLine'
  | 'bar'
  | 'multiBar'
  | 'scatter'
  | 'mixed'
  | 'raw'

const datasetPresets: readonly { value: DatasetPreset, label: string }[] = [
  { value: 'singleLine', label: 'Single Line' },
  { value: 'multiLine', label: 'Multi Line' },
  { value: 'bar', label: 'Single Bar' },
  { value: 'multiBar', label: 'Multi Bar' },
  { value: 'scatter', label: 'Scatter / Bubble' },
  { value: 'mixed', label: 'Mixed (All 4)' },
  { value: 'raw', label: 'Raw ChartDataList' }
]

const rawTypes: readonly ChartSeriesType[] = ['line', 'bar', 'scatter', 'reference']
const visibilityAxes: readonly ChartVisibilityAxis[] = ['all', 'x', 'y', 'none']
const visibilityModes: readonly ChartVisibilityMode[] = ['all', 'edge', 'start', 'end', 'none']
const lineStyles: readonly ChartLineStyle[] = ['solid', 'dashed', 'dotted']
const areaStyles: readonly ChartAreaStyle[] = ['gradient', 'soft', 'tinted', 'filled', 'none']
const lineCurves: readonly ChartLineCurve[] = ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter']
const lineSizes: readonly ChartLineSize[] = ['sm', 'md', 'lg', 'xl']
const barStyles: readonly ChartBarStyle[] = ['filled', 'tinted', 'gradient']
const scatterShapes: readonly ChartScatterPointShape[] = ['circle', 'square', 'diamond', 'triangle']
const scatterPointStyles: readonly ChartScatterPointStyle[] = ['filled', 'tinted', 'outlined']
const tickCountChoices: readonly number[] = [0, 3, 4, 6, 8]
const tickRoundingChoices: readonly number[] = [0, 0.1, 1, 100]
const paddingChoices: readonly number[] = [0, 4, 10, 16]

const chartRef = ref<ChartExpose | null>(null)
const { eventName, onEvent } = useDemoEvent()
const eventCount = ref<number>(0)
const eventPayload = ref<string>('No events yet')
const exposeResult = ref<string>('No expose call yet')

const datasetPreset = ref<DatasetPreset>('mixed')
const rawType = ref<ChartSeriesType>('line')
const direction = ref<ChartAxisDirection>('x')
const compact = ref<boolean>(false)
const disabled = ref<boolean>(false)
const stackedX = ref<boolean>(false)
const stackedY = ref<boolean>(false)
const axisVisibility = ref<ChartVisibilityAxis>('all')
const gridVisibility = ref<ChartVisibilityAxis>('all')
const gridLineStyle = ref<ChartLineStyle>('solid')
const showBaseline = ref<boolean>(true)
const showLegend = ref<boolean>(true)
const showTooltip = ref<boolean>(true)
const groupTooltip = ref<boolean>(true)
const useCustomGridLines = ref<boolean>(false)
const pointVisibility = ref<ChartVisibilityMode>('all')
const labelVisibility = ref<ChartVisibilityMode>('edge')
const tickCountX = ref<number>(4)
const tickCountY = ref<number>(4)
const tickRounding = ref<number>(0.1)
const paddingX = ref<number>(4)
const paddingY = ref<number>(0)
const paddingTop = ref<number>(4)
const denseThreshold = ref<number>(12)
const labelCollisionGap = ref<number>(2)

// Series-specific modifiers in the mixer
const lineAreaStyle = ref<ChartAreaStyle>('gradient')
const lineCurve = ref<ChartLineCurve>('smooth')
const lineSize = ref<ChartLineSize>('md')
const lineStyle = ref<ChartLineStyle>('solid')
const lineMutedStroke = ref<boolean>(false)
const lineShowLine = ref<boolean>(true)
const lineConnectNulls = ref<boolean>(false)

const barStyle = ref<ChartBarStyle>('filled')
const barColoredLabel = ref<boolean>(true)
const barOverlaid = ref<boolean>(false)
const barFloating = ref<boolean>(false)
const barShowConnectors = ref<boolean>(false)
const barShowTrack = ref<boolean>(false)

const scatterShape = ref<ChartScatterPointShape>('circle')
const scatterPointStyle = ref<ChartScatterPointStyle>('tinted')
const scatterColoredLabel = ref<boolean>(false)
const scatterShowTrendLine = ref<boolean>(false)

const mixerData = computed<ChartDataList | ChartSeriesList>(() => {
  const lineAttrs = {
    areaStyle: lineAreaStyle.value,
    curve: lineCurve.value,
    lineSize: lineSize.value,
    lineStyle: lineStyle.value,
    mutedStroke: lineMutedStroke.value,
    showLine: lineShowLine.value,
    connectNulls: lineConnectNulls.value
  }
  const barAttrs = {
    barStyle: barStyle.value,
    coloredLabel: barColoredLabel.value,
    overlaid: barOverlaid.value,
    floating: barFloating.value,
    showConnectors: barShowConnectors.value,
    showTrack: barShowTrack.value
  }
  const scatterAttrs = {
    shape: scatterShape.value,
    pointStyle: scatterPointStyle.value,
    coloredLabel: scatterColoredLabel.value,
    showTrendLine: scatterShowTrendLine.value
  }

  if (datasetPreset.value === 'raw') {
    if (rawType.value === 'scatter') {
      return chartScatterClusterA
    }
    if (rawType.value === 'reference') {
      return chartReferenceLineData
    }
    return chartMonthlyDataA
  }

  if (datasetPreset.value === 'singleLine') {
    return [{ ...chartSeriesPrimary, type: 'line', attrs: lineAttrs }]
  }

  if (datasetPreset.value === 'multiLine') {
    return chartMultiSeries.map((series, index) => ({
      ...series,
      type: 'line',
      attrs: {
        ...lineAttrs,
        areaStyle: index === 2 ? lineAreaStyle.value : 'none'
      }
    }))
  }

  if (datasetPreset.value === 'bar') {
    return [{
      name: 'revenueBar',
      label: 'Revenue',
      type: 'bar',
      palette: 'emerald',
      data: direction.value === 'y' ? chartHorizontalStackedA : chartMonthlyDataA,
      attrs: barAttrs
    }]
  }

  if (datasetPreset.value === 'multiBar') {
    if (direction.value === 'y') {
      return [
        { name: 'directY', label: 'Direct', type: 'bar', palette: 'emerald', data: chartHorizontalStackedA, attrs: barAttrs },
        { name: 'partnerY', label: 'Partner', type: 'bar', palette: 'indigo', data: chartHorizontalStackedB, attrs: barAttrs }
      ]
    }
    return chartMultiSeries.map(series => ({
      ...series,
      type: 'bar',
      attrs: barAttrs
    }))
  }

  if (datasetPreset.value === 'scatter') {
    return [
      { name: 'enterprise', label: 'Enterprise', type: 'scatter', palette: 'teal', data: chartScatterClusterA, attrs: scatterAttrs },
      { name: 'smb', label: 'SMB', type: 'scatter', palette: 'indigo', data: chartScatterClusterB, attrs: scatterAttrs }
    ]
  }

  return [
    {
      name: 'volume',
      label: 'Volume (Bar)',
      type: 'bar',
      palette: 'sky',
      data: chartMonthlyDataC.map(point => ({ x: point.x, y: Number(point.y) / 2 })),
      attrs: barAttrs
    },
    {
      name: 'revenue',
      label: 'Revenue (Line)',
      type: 'line',
      palette: 'emerald',
      data: chartMonthlyDataA,
      attrs: lineAttrs
    },
    {
      name: 'anomalies',
      label: 'Peaks (Scatter)',
      type: 'scatter',
      palette: 'violet',
      data: [
        { x: 2, y: 13450, size: 18 },
        { x: 4, y: 14567, size: 30 },
        { x: 7, y: 14890, size: 42 },
        { x: 10, y: 14321, size: 24 },
        { x: 12, y: 15432, size: 48 }
      ],
      attrs: scatterAttrs
    },
    {
      name: 'targets',
      label: 'Targets (Reference)',
      type: 'reference',
      palette: 'amber',
      data: chartReferenceLineData
    }
  ]
})

const mixerSeriesAttrs = computed(() => {
  if (datasetPreset.value !== 'raw') {
    return undefined
  }
  if (rawType.value === 'bar') {
    return {
      barStyle: barStyle.value,
      coloredLabel: barColoredLabel.value,
      overlaid: barOverlaid.value,
      floating: barFloating.value
    }
  }
  if (rawType.value === 'scatter') {
    return {
      shape: scatterShape.value,
      pointStyle: scatterPointStyle.value,
      coloredLabel: scatterColoredLabel.value
    }
  }
  if (rawType.value === 'line') {
    return {
      areaStyle: lineAreaStyle.value,
      curve: lineCurve.value,
      lineSize: lineSize.value,
      lineStyle: lineStyle.value,
      mutedStroke: lineMutedStroke.value,
      showLine: lineShowLine.value
    }
  }
  return undefined
})

const mixerGridLines = computed(() => (
  useCustomGridLines.value && datasetPreset.value !== 'scatter'
    ? chartGridLinesFull
    : undefined
))

const onFocusChange = (focusItem: ChartFocusItem | undefined): void => {
  eventCount.value += 1
  onEvent('focusChange', focusItem ?? null)
  eventPayload.value = JSON.stringify(focusItem ?? null)
}

const onLegendSelect = (legendItem: ChartLegendItem): void => {
  eventCount.value += 1
  onEvent('legendSelect', legendItem)
  eventPayload.value = JSON.stringify(legendItem)
}

const onPointSelect = (focusItem: ChartFocusItem): void => {
  eventCount.value += 1
  onEvent('select', focusItem)
  eventPayload.value = JSON.stringify(focusItem)
}

const onUpdateSize = (): void => {
  chartRef.value?.updateSize()
  exposeResult.value = 'updateSize() invoked'
}

const onUpdateOverlap = (): void => {
  chartRef.value?.updateOverlap()
  exposeResult.value = 'updateOverlap() invoked'
}

const onGetFocus = (): void => {
  exposeResult.value = `getFocus() => ${JSON.stringify(chartRef.value?.getFocus() ?? null)}`
}

const onClearFocus = (): void => {
  chartRef.value?.clearFocus()
  exposeResult.value = 'clearFocus() invoked'
}

const onResetAll = (): void => {
  datasetPreset.value = 'mixed'
  rawType.value = 'line'
  direction.value = 'x'
  compact.value = false
  disabled.value = false
  stackedX.value = false
  stackedY.value = false
  axisVisibility.value = 'all'
  gridVisibility.value = 'all'
  gridLineStyle.value = 'solid'
  showBaseline.value = true
  showLegend.value = true
  showTooltip.value = true
  groupTooltip.value = true
  useCustomGridLines.value = false
  pointVisibility.value = 'all'
  labelVisibility.value = 'edge'
  tickCountX.value = 4
  tickCountY.value = 4
  tickRounding.value = 0.1
  paddingX.value = 4
  paddingY.value = 0
  paddingTop.value = 4
  denseThreshold.value = 12
  labelCollisionGap.value = 2

  lineAreaStyle.value = 'gradient'
  lineCurve.value = 'smooth'
  lineSize.value = 'md'
  lineStyle.value = 'solid'
  lineMutedStroke.value = false
  lineShowLine.value = true
  lineConnectNulls.value = false

  barStyle.value = 'filled'
  barColoredLabel.value = true
  barOverlaid.value = false
  barFloating.value = false
  barShowConnectors.value = false
  barShowTrack.value = false

  scatterShape.value = 'circle'
  scatterPointStyle.value = 'tinted'
  scatterColoredLabel.value = false
  scatterShowTrendLine.value = false

  eventCount.value = 0
  eventPayload.value = 'No events yet'
  exposeResult.value = 'All properties reset to defaults'
  chartRef.value?.clearFocus()
}

const activeSummary = computed(() => ({
  preset: datasetPreset.value,
  type: datasetPreset.value === 'raw' ? rawType.value : 'per-series',
  direction: direction.value,
  compact: compact.value,
  disabled: disabled.value,
  stackedX: stackedX.value,
  stackedY: stackedY.value,
  axisVisibility: axisVisibility.value,
  gridVisibility: gridVisibility.value,
  gridLineStyle: gridLineStyle.value,
  showBaseline: showBaseline.value,
  pointVisibility: pointVisibility.value,
  labelVisibility: labelVisibility.value,
  showLegend: showLegend.value,
  showTooltip: showTooltip.value,
  groupTooltip: groupTooltip.value,
  ticks: `${tickCountX.value}x${tickCountY.value} (round: ${tickRounding.value})`,
  padding: `x:${paddingX.value}% y:${paddingY.value}% top:${paddingTop.value}%`
}))

const hasLineInPreset = computed(() => (
  datasetPreset.value === 'singleLine'
  || datasetPreset.value === 'multiLine'
  || datasetPreset.value === 'mixed'
  || (datasetPreset.value === 'raw' && rawType.value === 'line')
))

const hasBarInPreset = computed(() => (
  datasetPreset.value === 'bar'
  || datasetPreset.value === 'multiBar'
  || datasetPreset.value === 'mixed'
  || (datasetPreset.value === 'raw' && rawType.value === 'bar')
))

const hasScatterInPreset = computed(() => (
  datasetPreset.value === 'scatter'
  || datasetPreset.value === 'mixed'
  || (datasetPreset.value === 'raw' && rawType.value === 'scatter')
))

function nextValue<T>(list: readonly T[], current: T): T {
  return list[(list.indexOf(current) + 1) % list.length]
}
</script>

<template>
  <D1Group label="Minimal Default Reference">
    <DemoBox>
      <div class="d1-font--labelSmall demo-chart-playground__caption">
        Minimal usage: &lt;D1Chart :data="chartMonthlyDataA" /&gt; (all defaults)
      </div>
      <D1Chart
        data-testid="demo-chart-minimal-default"
        aria-label="Minimal default line chart"
        :data="chartMonthlyDataA"
      />
    </DemoBox>
  </D1Group>

  <D1Group label="Interactive Property Mixer (Combine All Properties)">
    <DemoBox class="demo-chart-playground__controls">
      <div class="d1-font--labelSmall demo-chart-playground__row-title">Dataset &amp; Series Mode</div>
      <DemoFlex>
        <D1Button
          v-for="preset in datasetPresets"
          :key="preset.value"
          :data-testid="`demo-mixer-preset-${preset.value}`"
          size="xs"
          :primary="datasetPreset === preset.value"
          :outline="datasetPreset !== preset.value"
          :label="preset.label"
          @click="datasetPreset = preset.value"
        />
        <D1Button
          v-if="datasetPreset === 'raw'"
          data-testid="demo-mixer-raw-type"
          size="xs"
          secondary
          :label="`type: ${rawType}`"
          @click="rawType = nextValue(rawTypes, rawType)"
        />
        <D1Button
          data-testid="demo-mixer-reset"
          size="xs"
          outline
          label="Reset All"
          @click="onResetAll"
        />
      </DemoFlex>

      <div class="d1-font--labelSmall demo-chart-playground__row-title">Layout, Axes, Grid &amp; Stacking</div>
      <DemoFlex>
        <D1Button
          data-testid="demo-mixer-direction"
          size="xs"
          :primary="direction === 'y'"
          :outline="direction !== 'y'"
          :label="`direction: ${direction}`"
          @click="direction = direction === 'x' ? 'y' : 'x'"
        />
        <D1Button
          data-testid="demo-mixer-compact"
          size="xs"
          :primary="compact"
          :outline="!compact"
          :label="`compact: ${compact ? 'ON' : 'OFF'}`"
          @click="compact = !compact"
        />
        <D1Button
          data-testid="demo-mixer-disabled"
          size="xs"
          :primary="disabled"
          :outline="!disabled"
          :label="`disabled: ${disabled ? 'ON' : 'OFF'}`"
          @click="disabled = !disabled"
        />
        <D1Button
          data-testid="demo-mixer-stacked-x"
          size="xs"
          :primary="stackedX"
          :outline="!stackedX"
          :label="`stackedX: ${stackedX ? 'ON' : 'OFF'}`"
          @click="stackedX = !stackedX"
        />
        <D1Button
          data-testid="demo-mixer-stacked-y"
          size="xs"
          :primary="stackedY"
          :outline="!stackedY"
          :label="`stackedY: ${stackedY ? 'ON' : 'OFF'}`"
          @click="stackedY = !stackedY"
        />
        <D1Button
          data-testid="demo-mixer-axis-visibility"
          size="xs"
          outline
          :label="`axisVisibility: ${axisVisibility}`"
          @click="axisVisibility = nextValue(visibilityAxes, axisVisibility)"
        />
        <D1Button
          data-testid="demo-mixer-grid-visibility"
          size="xs"
          outline
          :label="`gridVisibility: ${gridVisibility}`"
          @click="gridVisibility = nextValue(visibilityAxes, gridVisibility)"
        />
        <D1Button
          data-testid="demo-mixer-grid-line-style"
          size="xs"
          outline
          :label="`gridLineStyle: ${gridLineStyle}`"
          @click="gridLineStyle = nextValue(lineStyles, gridLineStyle)"
        />
        <D1Button
          data-testid="demo-mixer-baseline"
          size="xs"
          :primary="showBaseline"
          :outline="!showBaseline"
          :label="`showBaseline: ${showBaseline ? 'ON' : 'OFF'}`"
          @click="showBaseline = !showBaseline"
        />
        <D1Button
          data-testid="demo-mixer-custom-grid"
          size="xs"
          :primary="useCustomGridLines"
          :outline="!useCustomGridLines"
          :label="`gridLines: ${useCustomGridLines ? 'Custom Months' : 'Auto Ticks'}`"
          @click="useCustomGridLines = !useCustomGridLines"
        />
      </DemoFlex>

      <div class="d1-font--labelSmall demo-chart-playground__row-title">Points, Labels, Legend, Tooltip &amp; Scale</div>
      <DemoFlex>
        <D1Button
          data-testid="demo-mixer-point-visibility"
          size="xs"
          outline
          :label="`pointVisibility: ${pointVisibility}`"
          @click="pointVisibility = nextValue(visibilityModes, pointVisibility)"
        />
        <D1Button
          data-testid="demo-mixer-label-visibility"
          size="xs"
          outline
          :label="`labelVisibility: ${labelVisibility}`"
          @click="labelVisibility = nextValue(visibilityModes, labelVisibility)"
        />
        <D1Button
          data-testid="demo-mixer-legend"
          size="xs"
          :primary="showLegend"
          :outline="!showLegend"
          :label="`showLegend: ${showLegend ? 'ON' : 'OFF'}`"
          @click="showLegend = !showLegend"
        />
        <D1Button
          data-testid="demo-mixer-tooltip"
          size="xs"
          :primary="showTooltip"
          :outline="!showTooltip"
          :label="`showTooltip: ${showTooltip ? 'ON' : 'OFF'}`"
          @click="showTooltip = !showTooltip"
        />
        <D1Button
          data-testid="demo-mixer-group-tooltip"
          size="xs"
          :primary="groupTooltip"
          :outline="!groupTooltip"
          :label="`groupTooltip: ${groupTooltip ? 'ON' : 'OFF'}`"
          @click="groupTooltip = !groupTooltip"
        />
        <D1Button
          data-testid="demo-mixer-tick-x"
          size="xs"
          outline
          :label="`tickCountX: ${tickCountX}`"
          @click="tickCountX = nextValue(tickCountChoices, tickCountX)"
        />
        <D1Button
          data-testid="demo-mixer-tick-y"
          size="xs"
          outline
          :label="`tickCountY: ${tickCountY}`"
          @click="tickCountY = nextValue(tickCountChoices, tickCountY)"
        />
        <D1Button
          data-testid="demo-mixer-tick-rounding"
          size="xs"
          outline
          :label="`tickRounding: ${tickRounding}`"
          @click="tickRounding = nextValue(tickRoundingChoices, tickRounding)"
        />
        <D1Button
          data-testid="demo-mixer-padding-x"
          size="xs"
          outline
          :label="`paddingX: ${paddingX}%`"
          @click="paddingX = nextValue(paddingChoices, paddingX)"
        />
        <D1Button
          data-testid="demo-mixer-padding-y"
          size="xs"
          outline
          :label="`paddingY: ${paddingY}%`"
          @click="paddingY = nextValue(paddingChoices, paddingY)"
        />
        <D1Button
          data-testid="demo-mixer-padding-top"
          size="xs"
          outline
          :label="`paddingTop: ${paddingTop}%`"
          @click="paddingTop = nextValue(paddingChoices, paddingTop)"
        />
      </DemoFlex>

      <template v-if="hasLineInPreset">
        <div class="d1-font--labelSmall demo-chart-playground__row-title">Line Series Modifiers</div>
        <DemoFlex>
          <D1Button
            size="xs"
            outline
            :label="`areaStyle: ${lineAreaStyle}`"
            @click="lineAreaStyle = nextValue(areaStyles, lineAreaStyle)"
          />
          <D1Button
            size="xs"
            outline
            :label="`curve: ${lineCurve}`"
            @click="lineCurve = nextValue(lineCurves, lineCurve)"
          />
          <D1Button
            size="xs"
            outline
            :label="`lineSize: ${lineSize}`"
            @click="lineSize = nextValue(lineSizes, lineSize)"
          />
          <D1Button
            size="xs"
            outline
            :label="`lineStyle: ${lineStyle}`"
            @click="lineStyle = nextValue(lineStyles, lineStyle)"
          />
          <D1Button
            size="xs"
            :primary="lineMutedStroke"
            :outline="!lineMutedStroke"
            :label="`mutedStroke: ${lineMutedStroke ? 'ON' : 'OFF'}`"
            @click="lineMutedStroke = !lineMutedStroke"
          />
          <D1Button
            size="xs"
            :primary="lineShowLine"
            :outline="!lineShowLine"
            :label="`showLine: ${lineShowLine ? 'ON' : 'OFF'}`"
            @click="lineShowLine = !lineShowLine"
          />
          <D1Button
            size="xs"
            :primary="lineConnectNulls"
            :outline="!lineConnectNulls"
            :label="`connectNulls: ${lineConnectNulls ? 'ON' : 'OFF'}`"
            @click="lineConnectNulls = !lineConnectNulls"
          />
        </DemoFlex>
      </template>

      <template v-if="hasBarInPreset">
        <div class="d1-font--labelSmall demo-chart-playground__row-title">Bar Series Modifiers</div>
        <DemoFlex>
          <D1Button
            size="xs"
            outline
            :label="`barStyle: ${barStyle}`"
            @click="barStyle = nextValue(barStyles, barStyle)"
          />
          <D1Button
            size="xs"
            :primary="barColoredLabel"
            :outline="!barColoredLabel"
            :label="`coloredLabel: ${barColoredLabel ? 'ON' : 'OFF'}`"
            @click="barColoredLabel = !barColoredLabel"
          />
          <D1Button
            size="xs"
            :primary="barOverlaid"
            :outline="!barOverlaid"
            :label="`overlaid: ${barOverlaid ? 'ON' : 'OFF'}`"
            @click="barOverlaid = !barOverlaid"
          />
          <D1Button
            size="xs"
            :primary="barFloating"
            :outline="!barFloating"
            :label="`floating: ${barFloating ? 'ON' : 'OFF'}`"
            @click="barFloating = !barFloating"
          />
          <D1Button
            size="xs"
            :primary="barShowConnectors"
            :outline="!barShowConnectors"
            :label="`showConnectors: ${barShowConnectors ? 'ON' : 'OFF'}`"
            @click="barShowConnectors = !barShowConnectors"
          />
          <D1Button
            size="xs"
            :primary="barShowTrack"
            :outline="!barShowTrack"
            :label="`showTrack: ${barShowTrack ? 'ON' : 'OFF'}`"
            @click="barShowTrack = !barShowTrack"
          />
        </DemoFlex>
      </template>

      <template v-if="hasScatterInPreset">
        <div class="d1-font--labelSmall demo-chart-playground__row-title">Scatter / Bubble Modifiers</div>
        <DemoFlex>
          <D1Button
            size="xs"
            outline
            :label="`shape: ${scatterShape}`"
            @click="scatterShape = nextValue(scatterShapes, scatterShape)"
          />
          <D1Button
            size="xs"
            outline
            :label="`pointStyle: ${scatterPointStyle}`"
            @click="scatterPointStyle = nextValue(scatterPointStyles, scatterPointStyle)"
          />
          <D1Button
            size="xs"
            :primary="scatterColoredLabel"
            :outline="!scatterColoredLabel"
            :label="`coloredLabel: ${scatterColoredLabel ? 'ON' : 'OFF'}`"
            @click="scatterColoredLabel = !scatterColoredLabel"
          />
          <D1Button
            size="xs"
            :primary="scatterShowTrendLine"
            :outline="!scatterShowTrendLine"
            :label="`showTrendLine: ${scatterShowTrendLine ? 'ON' : 'OFF'}`"
            @click="scatterShowTrendLine = !scatterShowTrendLine"
          />
        </DemoFlex>
      </template>

      <div class="d1-font--labelSmall demo-chart-playground__row-title">Expose Methods</div>
      <DemoFlex>
        <D1Button size="xs" outline label="updateSize()" @click="onUpdateSize"/>
        <D1Button size="xs" outline label="updateOverlap()" @click="onUpdateOverlap"/>
        <D1Button size="xs" outline label="getFocus()" @click="onGetFocus"/>
        <D1Button size="xs" outline label="clearFocus()" @click="onClearFocus"/>
      </DemoFlex>
    </DemoBox>

    <DemoBox>
      <D1Chart
        ref="chartRef"
        data-testid="demo-chart-mixer"
        aria-label="Interactive property mixer chart"
        :type="rawType"
        :data="mixerData"
        :series-attrs="mixerSeriesAttrs"
        :direction="direction"
        :compact="compact"
        :disabled="disabled"
        :stacked-x="stackedX"
        :stacked-y="stackedY"
        :axis-visibility="axisVisibility"
        :grid-visibility="gridVisibility"
        :grid-line-style="gridLineStyle"
        :show-baseline="showBaseline"
        :show-legend="showLegend"
        :show-tooltip="showTooltip"
        :group-tooltip="groupTooltip"
        :grid-lines="mixerGridLines"
        :point-visibility="pointVisibility"
        :label-visibility="labelVisibility"
        :tick-count-x="useCustomGridLines ? 0 : tickCountX"
        :tick-count-y="tickCountY"
        :tick-rounding="tickRounding"
        :padding-x="paddingX"
        :padding-y="paddingY"
        :padding-top="paddingTop"
        :dense-threshold="denseThreshold"
        :label-collision-gap="labelCollisionGap"
        @focus-change="onFocusChange"
        @legend-select="onLegendSelect"
        @select="onPointSelect"
      />
    </DemoBox>

    <DemoValue data-testid="demo-mixer-state" label="Active Props" :value="activeSummary"/>
    <DemoValue data-testid="demo-mixer-event" label="Last Event" :value="`${eventName || 'none'} (#${eventCount}) => ${eventPayload}`"/>
    <DemoValue data-testid="demo-mixer-expose" label="Expose Result" :value="exposeResult"/>
  </D1Group>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-chart-playground {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.xs');
  }

  &__row-title {
    margin-top: ui.v('?sys.spacing.x');
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }

  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    @include ui.color(ui.v('?sys.palette.onSurfaceVariant'));
  }
}
</style>
