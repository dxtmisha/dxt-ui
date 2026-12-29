<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSparklineDesign,
  type ChartSparklineEmits,
  type ChartSparklineSlots
} from '@dxtmisha/constructor/ChartSparkline'

import { defaults, type ChartSparklineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSparkline',
  inheritAttrs: false
})

const emits = defineEmits<ChartSparklineEmits>()
const props = withDefaults(defineProps<ChartSparklineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSparkline': true,
    [`d1-chartSparkline--variant--${props.variant}`]: inArray(propsValues.variant, props.variant),
    [`d1-chartSparkline--curve--${props.curve}`]: inArray(propsValues.curve, props.curve),
    [`d1-chartSparkline--lineStyle--${props.lineStyle}`]: inArray(propsValues.lineStyle, props.lineStyle),
    [`d1-chartSparkline--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSparklineDesign(
  'd1.chartSparkline',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSparklineSlots>()
defineExpose(design.expose())
</script>
