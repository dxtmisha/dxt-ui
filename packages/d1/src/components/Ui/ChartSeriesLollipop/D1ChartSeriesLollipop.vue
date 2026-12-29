<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesLollipopDesign,
  type ChartSeriesLollipopEmits,
  type ChartSeriesLollipopSlots
} from '@dxtmisha/constructor/ChartSeriesLollipop'

import { defaults, type ChartSeriesLollipopProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesLollipop',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesLollipopEmits>()
const props = withDefaults(defineProps<ChartSeriesLollipopProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesLollipop': true,
    [`d1-chartSeriesLollipop--pointStyle--${props.pointStyle}`]: inArray(propsValues.pointStyle, props.pointStyle),
    'd1-chartSeriesLollipop--coloredLabel': props.coloredLabel,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesLollipopDesign(
  'd1.chartSeriesLollipop',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesLollipopSlots>()
defineExpose(design.expose())
</script>
