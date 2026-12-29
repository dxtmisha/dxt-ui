<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesScatterDesign,
  type ChartSeriesScatterEmits,
  type ChartSeriesScatterSlots
} from '@dxtmisha/constructor/ChartSeriesScatter'

import { defaults, type ChartSeriesScatterProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesScatter',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesScatterEmits>()
const props = withDefaults(defineProps<ChartSeriesScatterProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesScatter': true,
    [`d1-chartSeriesScatter--pointStyle--${props.pointStyle}`]: inArray(propsValues.pointStyle, props.pointStyle),
    [`d1-chartSeriesScatter--shape--${props.shape}`]: inArray(propsValues.shape, props.shape),
    'd1-chartSeriesScatter--coloredLabel': props.coloredLabel,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesScatterDesign(
  'd1.chartSeriesScatter',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesScatterSlots>()
defineExpose(design.expose())
</script>
