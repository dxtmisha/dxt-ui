<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesLineDesign,
  type ChartSeriesLineEmits,
  type ChartSeriesLineSlots
} from '@dxtmisha/constructor/ChartSeriesLine'

import { defaults, type ChartSeriesLineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesLine',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesLineEmits>()
const props = withDefaults(defineProps<ChartSeriesLineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesLine': true,
    [`d1-chartSeriesLine--areaStyle--${props.areaStyle}`]: inArray(propsValues.areaStyle, props.areaStyle),
    [`d1-chartSeriesLine--lineSize--${props.lineSize}`]: inArray(propsValues.lineSize, props.lineSize),
    [`d1-chartSeriesLine--lineStyle--${props.lineStyle}`]: inArray(propsValues.lineStyle, props.lineStyle),
    'd1-chartSeriesLine--mutedStroke': props.mutedStroke,
    [`d1-chartSeriesLine--curve--${props.curve}`]: inArray(propsValues.curve, props.curve),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesLineDesign(
  'd1.chartSeriesLine',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesLineSlots>()
defineExpose(design.expose())
</script>
