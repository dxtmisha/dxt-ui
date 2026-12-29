<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartSeriesCandlestickDesign,
  type ChartSeriesCandlestickEmits,
  type ChartSeriesCandlestickSlots
} from '@dxtmisha/constructor/ChartSeriesCandlestick'

import { defaults, type ChartSeriesCandlestickProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartSeriesCandlestick',
  inheritAttrs: false
})

const emits = defineEmits<ChartSeriesCandlestickEmits>()
const props = withDefaults(defineProps<ChartSeriesCandlestickProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartSeriesCandlestick': true,
    [`d1-chartSeriesCandlestick--candleStyle--${props.candleStyle}`]: inArray(propsValues.candleStyle, props.candleStyle),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartSeriesCandlestickDesign(
  'd1.chartSeriesCandlestick',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartSeriesCandlestickSlots>()
defineExpose(design.expose())
</script>
