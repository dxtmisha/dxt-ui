<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartTreemapSimpleDesign,
  type ChartTreemapSimpleEmits,
  type ChartTreemapSimpleSlots
} from '@dxtmisha/constructor/ChartTreemapSimple'

import { defaults, type ChartTreemapSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartTreemapSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartTreemapSimpleEmits>()
const props = withDefaults(defineProps<ChartTreemapSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartTreemapSimple': true,
    [`d1-chartTreemapSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartTreemapSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartTreemapSimpleDesign(
  'd1.chartTreemapSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartTreemapSimpleSlots>()
defineExpose(design.expose())
</script>
