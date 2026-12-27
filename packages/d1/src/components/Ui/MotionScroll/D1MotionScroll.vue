<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MotionScrollDesign,
  type MotionScrollEmits,
  type MotionScrollSlots
} from '@dxtmisha/constructor/MotionScroll'

import { D1Scrollbar } from '../Scrollbar'
import { defaults, type MotionScrollProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MotionScroll',
  inheritAttrs: false
})

const emits = defineEmits<MotionScrollEmits>()
const props = withDefaults(defineProps<MotionScrollProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-motionScroll': true,
    'd1-motionScroll--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MotionScrollDesign(
  'd1.motionScroll',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      scrollbar: D1Scrollbar
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MotionScrollSlots>()
defineExpose(design.expose())
</script>
