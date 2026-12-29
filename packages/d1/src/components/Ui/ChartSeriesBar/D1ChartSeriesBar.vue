<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesBarDesign,
  type ChartSeriesBarEmits,
  type ChartSeriesBarSlots
} from '@dxtmisha/constructor/ChartSeriesBar'

import { defaults, type ChartSeriesBarProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesBar',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesBarEmits>()
const props = withDefaults(defineProps<ChartSeriesBarProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesBar': true,
    [`d1-chartSeriesBar--barStyle--${props.barStyle}`]: inArray(propsValues.barStyle, props.barStyle),
    'd1-chartSeriesBar--coloredLabel': props.coloredLabel,
    'd1-chartSeriesBar--showConnectors': props.showConnectors,
    'd1-chartSeriesBar--overlaid': props.overlaid,
    'd1-chartSeriesBar--floating': props.floating,
    'd1-chartSeriesBar--showTrack': props.showTrack,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesBarDesign(
  'd1.chartSeriesBar',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesBarSlots>()
defineExpose(design.expose())
</script>
