<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  ProgressBarDesign,
  type ProgressBarEmits,
  type ProgressBarSlots
} from '@dxtmisha/constructor/ProgressBar'

import { defaults, type ProgressBarProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ProgressBar',
  inheritAttrs: false
})

const emits = defineEmits<ProgressBarEmits>()
const props = withDefaults(defineProps<ProgressBarProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-progressBar': true,
    'd1-progressBar--overlay': props.overlay,
    'd1-progressBar--blur': props.blur,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ProgressBarDesign(
  'd1.progressBar',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ProgressBarSlots>()
defineExpose(design.expose())
</script>
