<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartGridDesign,
  type ChartGridEmits,
  type ChartGridSlots
} from '@dxtmisha/constructor/ChartGrid'

import { defaults, type ChartGridProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartGrid',
  inheritAttrs: false
})

const emits = defineEmits<ChartGridEmits>()
const props = withDefaults(defineProps<ChartGridProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartGrid': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartGridDesign(
  'd1.chartGrid',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartGridSlots>()
defineExpose(design.expose())
</script>
