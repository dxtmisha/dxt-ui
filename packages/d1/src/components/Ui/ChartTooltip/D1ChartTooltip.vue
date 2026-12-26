<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartTooltipDesign,
  type ChartTooltipEmits,
  type ChartTooltipSlots
} from '@dxtmisha/constructor/ChartTooltip'

import { defaults, type ChartTooltipProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartTooltip',
  inheritAttrs: false
})

const emits = defineEmits<ChartTooltipEmits>()
const props = withDefaults(defineProps<ChartTooltipProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartTooltip': true,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartTooltipDesign(
  'd1.chartTooltip',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartTooltipSlots>()
defineExpose(design.expose())
</script>
