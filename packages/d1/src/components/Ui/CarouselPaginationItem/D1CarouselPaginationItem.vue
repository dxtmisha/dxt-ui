<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CarouselPaginationItemDesign,
  type CarouselPaginationItemEmits,
  type CarouselPaginationItemSlots
} from '@dxtmisha/constructor/CarouselPaginationItem'

import { defaults, type CarouselPaginationItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CarouselPaginationItem',
  inheritAttrs: false
})

const emits = defineEmits<CarouselPaginationItemEmits>()
const props = withDefaults(defineProps<CarouselPaginationItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-carouselPaginationItem': true,
    [`d1-carouselPaginationItem--type--${props.type}`]: inArray(propsValues.type, props.type),
    'd1-carouselPaginationItem--vertical': props.vertical,
    'd1-carouselPaginationItem--selected': props.selected,
    'd1-carouselPaginationItem--readonly': props.readonly,
    'd1-carouselPaginationItem--disabled': props.disabled,
    [`d1-carouselPaginationItem--scale--${props.scale}`]: inArray(propsValues.scale, props.scale),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CarouselPaginationItemDesign(
  'd1.carouselPaginationItem',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineSlots<CarouselPaginationItemSlots>()
defineExpose(design.expose())
</script>

<template>
  <render/>
</template>
