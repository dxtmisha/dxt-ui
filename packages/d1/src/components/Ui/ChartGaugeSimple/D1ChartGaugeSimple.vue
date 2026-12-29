<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartGaugeSimpleDesign,
  type ChartGaugeSimpleEmits,
  type ChartGaugeSimpleSlots
} from '@dxtmisha/constructor/ChartGaugeSimple'

import { defaults, type ChartGaugeSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartGaugeSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartGaugeSimpleEmits>()
const props = withDefaults(defineProps<ChartGaugeSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartGaugeSimple': true,
    [`d1-chartGaugeSimple--shape--${props.shape}`]: inArray(propsValues.shape, props.shape),
    [`d1-chartGaugeSimple--legendPosition--${props.legendPosition}`]: inArray(propsValues.legendPosition, props.legendPosition),
    [`d1-chartGaugeSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartGaugeSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartGaugeSimpleDesign(
  'd1.chartGaugeSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartGaugeSimpleSlots>()
defineExpose(design.expose())
</script>
