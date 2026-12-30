<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedNameDesign,
  type FormattedNameEmits,
  type FormattedNameSlots
} from '@dxtmisha/constructor/FormattedName'

import { defaults, type FormattedNameProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedName',
  inheritAttrs: false
})

const emits = defineEmits<FormattedNameEmits>()
const props = withDefaults(defineProps<FormattedNameProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedName': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedNameDesign(
  'd1.formattedName',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedNameSlots>()
defineExpose(design.expose())
</script>
