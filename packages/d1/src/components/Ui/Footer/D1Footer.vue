<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  FooterDesign,
  type FooterEmits,
  type FooterSlots
} from '@dxtmisha/constructor/Footer'

import { defaults, type FooterProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Footer',
  inheritAttrs: false
})

const emits = defineEmits<FooterEmits>()
const props = withDefaults(defineProps<FooterProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-footer': true,
    [`d1-footer--align--${props.align}`]: inArray(propsValues.align, props.align),
    'd1-footer--divider': props.divider
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FooterDesign(
  'd1.footer',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FooterSlots>()
defineExpose(design.expose())
</script>
