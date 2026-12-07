<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  RippleDesign,
  type RippleEmits,
  type RippleSlots
} from '@dxtmisha/constructor/Ripple'

import { defaults, type RippleProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Ripple',
  inheritAttrs: false
})

const emits = defineEmits<RippleEmits>()
const props = withDefaults(defineProps<RippleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-ripple': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new RippleDesign(
  'd1.ripple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineSlots<RippleSlots>()
defineExpose(design.expose())
</script>

<template>
  <render/>
</template>
