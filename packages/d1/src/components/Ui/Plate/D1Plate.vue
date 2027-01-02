<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  PlateDesign,
  type PlateEmits,
  type PlateSlots
} from '@dxtmisha/constructor/Plate'

import { defaults, type PlateProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Plate',
  inheritAttrs: false
})

const emits = defineEmits<PlateEmits>()
const props = withDefaults(defineProps<PlateProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-plate': true,
    'd1-plate--inverse': props.inverse
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new PlateDesign(
  'd1.plate',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<PlateSlots>()
defineExpose(design.expose())
</script>
