<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  NavigationPanelDesign,
  type NavigationPanelEmits,
  type NavigationPanelSlots
} from '@dxtmisha/constructor/NavigationPanel'

import { D1MotionAxis } from '../MotionAxis'
import { D1MotionFade } from '../MotionFade'
import { D1NavigationList } from '../NavigationList'
import { D1NavigationRail } from '../NavigationRail'

import { defaults, type NavigationPanelProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1NavigationPanel',
  inheritAttrs: false
})

const emits = defineEmits<NavigationPanelEmits>()
const props = withDefaults(defineProps<NavigationPanelProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-navigationPanel': true,
    'd1-navigationPanel--compact': props.compact,
    [`d1-navigationPanel--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new NavigationPanelDesign(
  'd1.navigationPanel',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      motionAxis: D1MotionAxis,
      motionFade: D1MotionFade,
      navigationList: D1NavigationList,
      navigationRail: D1NavigationRail
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<NavigationPanelSlots>()
defineExpose(design.expose())
</script>
