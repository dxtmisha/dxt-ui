<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedPercentDesign,
  type FormattedPercentEmits,
  type FormattedPercentSlots
} from '@dxtmisha/constructor/FormattedPercent'

import { defaults, type FormattedPercentProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedPercent',
  inheritAttrs: false
})

const emits = defineEmits<FormattedPercentEmits>()
const props = withDefaults(defineProps<FormattedPercentProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedPercent': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedPercentDesign(
  'd1.formattedPercent',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedPercentSlots>()
defineExpose(design.expose())
</script>
