<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesWaterfallDesign,
  type ChartSeriesWaterfallEmits,
  type ChartSeriesWaterfallSlots
} from '@dxtmisha/constructor/ChartSeriesWaterfall'

import { defaults, type ChartSeriesWaterfallProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesWaterfall',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesWaterfallEmits>()
const props = withDefaults(defineProps<ChartSeriesWaterfallProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesWaterfall': true,
    [`d1-chartSeriesWaterfall--barStyle--${props.barStyle}`]: inArray(propsValues.barStyle, props.barStyle),
    'd1-chartSeriesWaterfall--coloredLabel': props.coloredLabel,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesWaterfallDesign(
  'd1.chartSeriesWaterfall',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesWaterfallSlots>()
defineExpose(design.expose())
</script>
