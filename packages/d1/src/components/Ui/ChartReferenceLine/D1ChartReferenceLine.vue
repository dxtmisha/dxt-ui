<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartReferenceLineDesign,
  type ChartReferenceLineEmits,
  type ChartReferenceLineSlots
} from '@dxtmisha/constructor/ChartReferenceLine'

import { defaults, type ChartReferenceLineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartReferenceLine',
  inheritAttrs: false
})

const emits = defineEmits<ChartReferenceLineEmits>()
const props = withDefaults(defineProps<ChartReferenceLineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartReferenceLine': true,
    [`d1-chartReferenceLine--lineStyle--${props.lineStyle}`]: inArray(propsValues.lineStyle, props.lineStyle),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartReferenceLineDesign(
  'd1.chartReferenceLine',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartReferenceLineSlots>()
defineExpose(design.expose())
</script>
