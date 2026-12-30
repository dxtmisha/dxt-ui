<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedPluralDesign,
  type FormattedPluralEmits,
  type FormattedPluralSlots
} from '@dxtmisha/constructor/FormattedPlural'

import { defaults, type FormattedPluralProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedPlural',
  inheritAttrs: false
})

const emits = defineEmits<FormattedPluralEmits>()
const props = withDefaults(defineProps<FormattedPluralProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedPlural': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedPluralDesign(
  'd1.formattedPlural',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedPluralSlots>()
defineExpose(design.expose())
</script>
