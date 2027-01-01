<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  PageMainDesign,
  type PageMainEmits,
  type PageMainSlots
} from '@dxtmisha/constructor/PageMain'

import { defaults, type PageMainProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1PageMain',
  inheritAttrs: false
})

const emits = defineEmits<PageMainEmits>()
const props = withDefaults(defineProps<PageMainProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-pageMain': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new PageMainDesign(
  'd1.pageMain',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<PageMainSlots>()
defineExpose(design.expose())
</script>
