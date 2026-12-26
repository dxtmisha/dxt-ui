<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartLegendDesign,
  type ChartLegendEmits,
  type ChartLegendSlots
} from '@dxtmisha/constructor/ChartLegend'

import { defaults, type ChartLegendProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartLegend',
  inheritAttrs: false
})

const emits = defineEmits<ChartLegendEmits>()
const props = withDefaults(defineProps<ChartLegendProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartLegend': true,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartLegendDesign(
  'd1.chartLegend',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartLegendSlots>()
defineExpose(design.expose())
</script>
