<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartPieDesign,
  type ChartPieEmits,
  type ChartPieSlots
} from '@dxtmisha/constructor/ChartPie'

import { defaults, type ChartPieProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartPie',
  inheritAttrs: false
})

const emits = defineEmits<ChartPieEmits>()
const props = withDefaults(defineProps<ChartPieProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartPie': true,
    'd1-chartPie--donut': props.donut,
    [`d1-chartPie--legendPosition--${props.legendPosition}`]: inArray(propsValues.legendPosition, props.legendPosition),
    [`d1-chartPie--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartPie--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartPieDesign(
  'd1.chartPie',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartPieSlots>()
defineExpose(design.expose())
</script>
