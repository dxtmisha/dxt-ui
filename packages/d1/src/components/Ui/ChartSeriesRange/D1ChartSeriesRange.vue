<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesRangeDesign,
  type ChartSeriesRangeEmits,
  type ChartSeriesRangeSlots
} from '@dxtmisha/constructor/ChartSeriesRange'

import { defaults, type ChartSeriesRangeProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesRange',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesRangeEmits>()
const props = withDefaults(defineProps<ChartSeriesRangeProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesRange': true,
    [`d1-chartSeriesRange--areaStyle--${props.areaStyle}`]: inArray(propsValues.areaStyle, props.areaStyle),
    [`d1-chartSeriesRange--lineStyle--${props.lineStyle}`]: inArray(propsValues.lineStyle, props.lineStyle),
    'd1-chartSeriesRange--showBoundaries': props.showBoundaries,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesRangeDesign(
  'd1.chartSeriesRange',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesRangeSlots>()
defineExpose(design.expose())
</script>
