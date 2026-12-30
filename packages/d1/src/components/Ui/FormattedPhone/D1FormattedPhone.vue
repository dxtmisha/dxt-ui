<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedPhoneDesign,
  type FormattedPhoneEmits,
  type FormattedPhoneSlots
} from '@dxtmisha/constructor/FormattedPhone'

import { defaults, type FormattedPhoneProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedPhone',
  inheritAttrs: false
})

const emits = defineEmits<FormattedPhoneEmits>()
const props = withDefaults(defineProps<FormattedPhoneProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedPhone': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedPhoneDesign(
  'd1.formattedPhone',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedPhoneSlots>()
defineExpose(design.expose())
</script>
