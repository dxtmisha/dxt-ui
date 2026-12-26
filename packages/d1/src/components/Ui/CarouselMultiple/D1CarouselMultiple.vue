<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CarouselMultipleDesign,
  type CarouselMultipleEmits,
  type CarouselMultipleSlots
} from '@dxtmisha/constructor/CarouselMultiple'

import { D1Button } from '../Button'
import { D1CarouselItem } from '../CarouselItem'
import { D1CarouselPagination } from '../CarouselPagination'

import { defaults, type CarouselMultipleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CarouselMultiple',
  inheritAttrs: false
})

const emits = defineEmits<CarouselMultipleEmits>()
const props = withDefaults(defineProps<CarouselMultipleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-carouselMultiple': true,
    'd1-carouselMultiple--vertical': props.vertical,
    'd1-carouselMultiple--bleed': props.bleed,
    [`d1-carouselMultiple--snap--${props.snap}`]: inArray(propsValues.snap, props.snap),
    [`d1-carouselMultiple--snapAlign--${props.snapAlign}`]: inArray(propsValues.snapAlign, props.snapAlign),
    [`d1-carouselMultiple--snapStop--${props.snapStop}`]: inArray(propsValues.snapStop, props.snapStop),
    [`d1-carouselMultiple--arrowsPosition--${props.arrowsPosition}`]: inArray(propsValues.arrowsPosition, props.arrowsPosition),
    [`d1-carouselMultiple--paginationPosition--${props.paginationPosition}`]: inArray(propsValues.paginationPosition, props.paginationPosition),
    [`d1-carouselMultiple--align--${props.align}`]: inArray(propsValues.align, props.align),
    'd1-carouselMultiple--itemAuto': props.itemAuto,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({
  roundedFull: true,
  secondary: true,
  size: 'sm' as const,
  blur: props.arrowsPosition === 'inside'
}))

const design = new CarouselMultipleDesign(
  'd1.carouselMultiple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      carouselItem: D1CarouselItem,
      carouselPagination: D1CarouselPagination
    },
    compMod: {
      previous: buttonMod,
      next: buttonMod,
      autoplay: buttonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CarouselMultipleSlots>()
defineExpose(design.expose())
</script>
