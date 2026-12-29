<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartBulletSimpleDesign,
  type ChartBulletSimpleEmits,
  type ChartBulletSimpleSlots
} from '@dxtmisha/constructor/ChartBulletSimple'

import { defaults, type ChartBulletSimpleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartBulletSimple',
  inheritAttrs: false
})

const emits = defineEmits<ChartBulletSimpleEmits>()
const props = withDefaults(defineProps<ChartBulletSimpleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartBulletSimple': true,
    [`d1-chartBulletSimple--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-chartBulletSimple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-chartBulletSimple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartBulletSimpleDesign(
  'd1.chartBulletSimple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartBulletSimpleSlots>()
defineExpose(design.expose())
</script>
