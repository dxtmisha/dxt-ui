<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  DrawerDesign,
  type DrawerEmits,
  type DrawerSlots
} from '@dxtmisha/constructor/Drawer'

import { D1Actions } from '../Actions'
import { D1Bars } from '../Bars'
import { D1Window } from '../Window'

import { defaults, type DrawerProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Drawer',
  inheritAttrs: false
})

const emits = defineEmits<DrawerEmits>()
const props = withDefaults(defineProps<DrawerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-drawer': true,
    [`d1-drawer--position--${props.position}`]: inArray(propsValues.position, props.position),
    'd1-drawer--divider': props.divider,
    [`d1-drawer--width--${props.width}`]: inArray(propsValues.width, props.width)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new DrawerDesign(
  'd1.drawer',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      window: D1Window,
      bars: D1Bars,
      actions: D1Actions
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<DrawerSlots>()
defineExpose(design.expose())
</script>
