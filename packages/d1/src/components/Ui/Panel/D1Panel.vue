<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  PanelDesign,
  type PanelEmits,
  type PanelSlots
} from '@dxtmisha/constructor/Panel'

import { defaults, type PanelProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Panel',
  inheritAttrs: false
})

const emits = defineEmits<PanelEmits>()
const props = withDefaults(defineProps<PanelProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-panel': true,
    'd1-panel--divider': props.divider,
    [`d1-panel--padding--${props.padding}`]: inArray(propsValues.padding, props.padding),
    'd1-panel--paddingByIndent': props.paddingByIndent
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new PanelDesign(
  'd1.panel',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<PanelSlots>()
defineExpose(design.expose())
</script>
