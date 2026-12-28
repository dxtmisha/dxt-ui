<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  WidgetDesign,
  type WidgetEmits,
  type WidgetSlots
} from '@dxtmisha/constructor/Widget'

import { defaults, type WidgetProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Widget',
  inheritAttrs: false
})

const emits = defineEmits<WidgetEmits>()
const props = withDefaults(defineProps<WidgetProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-widget': true,
    'd1-widget--editing': props.editing
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new WidgetDesign(
  'd1.widget',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<WidgetSlots>()
defineExpose(design.expose())
</script>
