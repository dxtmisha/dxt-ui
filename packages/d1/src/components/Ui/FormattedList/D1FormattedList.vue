<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedListDesign,
  type FormattedListEmits,
  type FormattedListSlots
} from '@dxtmisha/constructor/FormattedList'

import { defaults, type FormattedListProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedList',
  inheritAttrs: false
})

const emits = defineEmits<FormattedListEmits>()
const props = withDefaults(defineProps<FormattedListProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedList': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedListDesign(
  'd1.formattedList',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedListSlots>()
defineExpose(design.expose())
</script>
