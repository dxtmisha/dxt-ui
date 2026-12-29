<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartPieSimpleDesign,
  type ChartPieSimpleEmits,
  type ChartPieSimpleSlots
} from '@dxtmisha/constructor/ChartPieSimple'

import { defaults, type ChartPieSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartPieSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartPieSimpleEmits>()
const props = withDefaults(defineProps<ChartPieSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartPieSimple': true,
    'd1-chartPieSimple--donut': props.donut,
    [`d1-chartPieSimple--legendPosition--${props.legendPosition}`]: inArray(propsValues.legendPosition, props.legendPosition),
    [`d1-chartPieSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartPieSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartPieSimpleDesign(
  'd1.chartPieSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartPieSimpleSlots>()
defineExpose(design.expose())
</script>
