<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChartAxisDesign,
  type ChartAxisEmits,
  type ChartAxisSlots
} from '@dxtmisha/constructor/ChartAxis'

import { defaults, type ChartAxisProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChartAxis',
  inheritAttrs: false
})

const emits = defineEmits<ChartAxisEmits>()
const props = withDefaults(defineProps<ChartAxisProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chartAxis': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChartAxisDesign(
  'd1.chartAxis',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChartAxisSlots>()
defineExpose(design.expose())
</script>
