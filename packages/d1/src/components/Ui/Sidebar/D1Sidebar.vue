<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SidebarDesign,
  type SidebarEmits,
  type SidebarSlots
} from '@dxtmisha/constructor/Sidebar'

import { defaults, type SidebarProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Sidebar',
  inheritAttrs: false
})

const emits = defineEmits<SidebarEmits>()
const props = withDefaults(defineProps<SidebarProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-sidebar': true,
    [`d1-sidebar--side--${props.side}`]: inArray(propsValues.side, props.side),
    [`d1-sidebar--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-sidebar--container--${props.container}`]: inArray(propsValues.container, props.container)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SidebarDesign(
  'd1.sidebar',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<SidebarSlots>()
defineExpose(design.expose())
</script>
