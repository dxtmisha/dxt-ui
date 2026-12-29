<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedDateDesign,
  type FormattedDateEmits,
  type FormattedDateSlots
} from '@dxtmisha/constructor/FormattedDate'

import { defaults, type FormattedDateProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedDate',
  inheritAttrs: false
})

const emits = defineEmits<FormattedDateEmits>()
const props = withDefaults(defineProps<FormattedDateProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedDate': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedDateDesign(
  'd1.formattedDate',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedDateSlots>()
defineExpose(design.expose())
</script>
