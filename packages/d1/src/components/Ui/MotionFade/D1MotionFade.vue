<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MotionFadeDesign,
  type MotionFadeEmits,
  type MotionFadeSlots
} from '@dxtmisha/constructor/MotionFade'

import { defaults, type MotionFadeProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MotionFade',
  inheritAttrs: false
})

const emits = defineEmits<MotionFadeEmits>()
const props = withDefaults(defineProps<MotionFadeProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-motionFade': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MotionFadeDesign(
  'd1.motionFade',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<MotionFadeSlots>()
defineExpose(design.expose())
</script>
