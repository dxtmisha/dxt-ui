<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatDividerDesign,
  type ChatDividerEmits,
  type ChatDividerSlots
} from '@dxtmisha/constructor/ChatDivider'

import { defaults, type ChatDividerProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatDivider',
  inheritAttrs: false
})

const emits = defineEmits<ChatDividerEmits>()
const props = withDefaults(defineProps<ChatDividerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatDivider': true,
    [`d1-chatDivider--type--${props.type}`]: inArray(propsValues.type, props.type),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatDividerDesign(
  'd1.chatDivider',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatDividerSlots>()
defineExpose(design.expose())
</script>
