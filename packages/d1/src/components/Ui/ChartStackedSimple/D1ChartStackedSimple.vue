<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartStackedSimpleDesign,
  type ChartStackedSimpleEmits,
  type ChartStackedSimpleSlots
} from '@dxtmisha/constructor/ChartStackedSimple'

import { defaults, type ChartStackedSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartStackedSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartStackedSimpleEmits>()
const props = withDefaults(defineProps<ChartStackedSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartStackedSimple': true,
    [`d1-chartStackedSimple--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-chartStackedSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartStackedSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartStackedSimpleDesign(
  'd1.chartStackedSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartStackedSimpleSlots>()
defineExpose(design.expose())
</script>
