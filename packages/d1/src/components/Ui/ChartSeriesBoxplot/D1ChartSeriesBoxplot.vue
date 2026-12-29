<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesBoxplotDesign,
  type ChartSeriesBoxplotEmits,
  type ChartSeriesBoxplotSlots
} from '@dxtmisha/constructor/ChartSeriesBoxplot'

import { defaults, type ChartSeriesBoxplotProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesBoxplot',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesBoxplotEmits>()
const props = withDefaults(defineProps<ChartSeriesBoxplotProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesBoxplot': true,
    [`d1-chartSeriesBoxplot--boxStyle--${props.boxStyle}`]: inArray(propsValues.boxStyle, props.boxStyle),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesBoxplotDesign(
  'd1.chartSeriesBoxplot',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesBoxplotSlots>()
defineExpose(design.expose())
</script>
