<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesHeatmapDesign,
  type ChartSeriesHeatmapEmits,
  type ChartSeriesHeatmapSlots
} from '@dxtmisha/constructor/ChartSeriesHeatmap'

import { defaults, type ChartSeriesHeatmapProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesHeatmap',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesHeatmapEmits>()
const props = withDefaults(defineProps<ChartSeriesHeatmapProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesHeatmap': true,
    'd1-chartSeriesHeatmap--coloredLabel': props.coloredLabel,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesHeatmapDesign(
  'd1.chartSeriesHeatmap',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesHeatmapSlots>()
defineExpose(design.expose())
</script>
