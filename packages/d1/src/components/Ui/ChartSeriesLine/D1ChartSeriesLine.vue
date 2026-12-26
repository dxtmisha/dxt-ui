<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesLineDesign,
  type ChartSeriesLineEmits,
  type ChartSeriesLineSlots
} from '@dxtmisha/constructor/ChartSeriesLine'

import { defaults, type ChartSeriesLineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesLine',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesLineEmits>()
const props = withDefaults(defineProps<ChartSeriesLineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesLine': true,
    [`d1-chartSeriesLine--variant--${props.variant}`]: inArray(propsValues.variant, props.variant),
    [`d1-chartSeriesLine--lineSize--${props.lineSize}`]: inArray(propsValues.lineSize, props.lineSize),
    'd1-chartSeriesLine--dasharray': props.dasharray,
    'd1-chartSeriesLine--lineGhost': props.lineGhost,
    'd1-chartSeriesLine--direct': props.direct,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesLineDesign(
  'd1.chartSeriesLine',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesLineSlots>()
defineExpose(design.expose())
</script>
