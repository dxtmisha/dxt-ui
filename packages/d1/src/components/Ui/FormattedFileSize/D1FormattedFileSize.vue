<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedFileSizeDesign,
  type FormattedFileSizeEmits,
  type FormattedFileSizeSlots
} from '@dxtmisha/constructor/FormattedFileSize'

import { defaults, type FormattedFileSizeProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedFileSize',
  inheritAttrs: false
})

const emits = defineEmits<FormattedFileSizeEmits>()
const props = withDefaults(defineProps<FormattedFileSizeProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedFileSize': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedFileSizeDesign(
  'd1.formattedFileSize',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedFileSizeSlots>()
defineExpose(design.expose())
</script>
