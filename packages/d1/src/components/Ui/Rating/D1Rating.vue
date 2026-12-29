<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  RatingDesign,
  type RatingEmits,
  type RatingSlots
} from '@dxtmisha/constructor/Rating'

import { D1Icon } from '../Icon'

import { defaults, type RatingProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Rating',
  inheritAttrs: false
})

const emits = defineEmits<RatingEmits>()
const props = withDefaults(defineProps<RatingProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-rating': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new RatingDesign(
  'd1.rating',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<RatingSlots>()
defineExpose(design.expose())
</script>
