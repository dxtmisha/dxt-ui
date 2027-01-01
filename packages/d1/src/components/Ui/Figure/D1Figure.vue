<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FigureDesign,
  type FigureEmits,
  type FigureSlots
} from '@dxtmisha/constructor/Figure'

import { D1Image } from '../Image'

import { defaults, type FigureProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Figure',
  inheritAttrs: false
})

const emits = defineEmits<FigureEmits>()
const props = withDefaults(defineProps<FigureProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-figure': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FigureDesign(
  'd1.figure',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      image: D1Image
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<FigureSlots>()
defineExpose(design.expose())
</script>
