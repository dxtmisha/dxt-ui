<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartFunnelSimpleDesign,
  type ChartFunnelSimpleEmits,
  type ChartFunnelSimpleSlots
} from '@dxtmisha/constructor/ChartFunnelSimple'

import { defaults, type ChartFunnelSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartFunnelSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartFunnelSimpleEmits>()
const props = withDefaults(defineProps<ChartFunnelSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartFunnelSimple': true,
    [`d1-chartFunnelSimple--align--${props.align}`]: inArray(propsValues.align, props.align),
    [`d1-chartFunnelSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartFunnelSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartFunnelSimpleDesign(
  'd1.chartFunnelSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartFunnelSimpleSlots>()
defineExpose(design.expose())
</script>
