<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TableOfContentsDesign,
  type TableOfContentsEmits,
  type TableOfContentsSlots
} from '@dxtmisha/constructor/TableOfContents'

import { defaults, type TableOfContentsProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1TableOfContents',
  inheritAttrs: false
})

const emits = defineEmits<TableOfContentsEmits>()
const props = withDefaults(defineProps<TableOfContentsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-tableOfContents': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new TableOfContentsDesign(
  'd1.tableOfContents',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<TableOfContentsSlots>()
defineExpose(design.expose())
</script>
