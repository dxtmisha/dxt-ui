<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartDesign,
  type ChartEmits,
  type ChartSlots
} from '@dxtmisha/constructor/Chart'

import { D1ChartAxis } from '../ChartAxis'
import { D1ChartGrid } from '../ChartGrid'
import { D1ChartLegend } from '../ChartLegend'
import { D1ChartReferenceLine } from '../ChartReferenceLine'
import { D1ChartSeriesBar } from '../ChartSeriesBar'
import { D1ChartSeriesBoxplot } from '../ChartSeriesBoxplot'
import { D1ChartSeriesCandlestick } from '../ChartSeriesCandlestick'
import { D1ChartSeriesHeatmap } from '../ChartSeriesHeatmap'
import { D1ChartSeriesLine } from '../ChartSeriesLine'
import { D1ChartSeriesLollipop } from '../ChartSeriesLollipop'
import { D1ChartSeriesRange } from '../ChartSeriesRange'
import { D1ChartSeriesScatter } from '../ChartSeriesScatter'
import { D1ChartSeriesWaterfall } from '../ChartSeriesWaterfall'
import { D1ChartTooltip } from '../ChartTooltip'

import { defaults, type ChartProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Chart',
  inheritAttrs: false
})

const emits = defineEmits<ChartEmits>()
const props = withDefaults(defineProps<ChartProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chart': true,
    'd1-chart--compact': props.compact,
    'd1-chart--disabled': props.disabled,
    'd1-chart--auto': props.auto,
    [`d1-chart--axisVisibility--${props.axisVisibility}`]: inArray(propsValues.axisVisibility, props.axisVisibility),
    [`d1-chart--size--${props.size}`]: inArray(propsValues.size, props.size)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartDesign(
  'd1.chart',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      chartAxis: D1ChartAxis,
      chartGrid: D1ChartGrid,
      chartLegend: D1ChartLegend,
      chartReferenceLine: D1ChartReferenceLine,
      chartSeriesBar: D1ChartSeriesBar,
      chartSeriesBoxplot: D1ChartSeriesBoxplot,
      chartSeriesCandlestick: D1ChartSeriesCandlestick,
      chartSeriesHeatmap: D1ChartSeriesHeatmap,
      chartSeriesLine: D1ChartSeriesLine,
      chartSeriesLollipop: D1ChartSeriesLollipop,
      chartSeriesRange: D1ChartSeriesRange,
      chartSeriesScatter: D1ChartSeriesScatter,
      chartSeriesWaterfall: D1ChartSeriesWaterfall,
      chartTooltip: D1ChartTooltip
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSlots>()
defineExpose(design.expose())
</script>
