<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartBarSimpleDesign,
  type ChartBarSimpleEmits,
  type ChartBarSimpleSlots
} from '@dxtmisha/constructor/ChartBarSimple'

import { defaults, type ChartBarSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartBarSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartBarSimpleEmits>()
const props = withDefaults(defineProps<ChartBarSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartBarSimple': true,
    [`d1-chartBarSimple--orientation--${props.orientation}`]: inArray(propsValues.orientation, props.orientation),
    [`d1-chartBarSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartBarSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartBarSimpleDesign(
  'd1.chartBarSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartBarSimpleSlots>()
defineExpose(design.expose())
</script>
