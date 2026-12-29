<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartRadarSimpleDesign,
  type ChartRadarSimpleEmits,
  type ChartRadarSimpleSlots
} from '@dxtmisha/constructor/ChartRadarSimple'

import { defaults, type ChartRadarSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartRadarSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartRadarSimpleEmits>()
const props = withDefaults(defineProps<ChartRadarSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartRadarSimple': true,
    [`d1-chartRadarSimple--gridShape--${props.gridShape}`]: inArray(propsValues.gridShape, props.gridShape),
    [`d1-chartRadarSimple--areaStyle--${props.areaStyle}`]: inArray(propsValues.areaStyle, props.areaStyle),
    [`d1-chartRadarSimple--legendPosition--${props.legendPosition}`]: inArray(propsValues.legendPosition, props.legendPosition),
    [`d1-chartRadarSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartRadarSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartRadarSimpleDesign(
  'd1.chartRadarSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartRadarSimpleSlots>()
defineExpose(design.expose())
</script>
