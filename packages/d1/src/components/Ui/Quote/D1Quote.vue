<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  QuoteDesign,
  type QuoteEmits,
  type QuoteSlots
} from '@dxtmisha/constructor/Quote'

import { D1Image } from '../Image'

import { defaults, type QuoteProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Quote',
  inheritAttrs: false
})

const emits = defineEmits<QuoteEmits>()
const props = withDefaults(defineProps<QuoteProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-quote': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new QuoteDesign(
  'd1.quote',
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
defineSlots<QuoteSlots>()
defineExpose(design.expose())
</script>
