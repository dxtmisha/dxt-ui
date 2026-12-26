<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CarouselDesign,
  type CarouselEmits,
  type CarouselSlots
} from '@dxtmisha/constructor/Carousel'

import { D1Button } from '../Button'
import { D1CarouselItem } from '../CarouselItem'
import { D1CarouselPagination } from '../CarouselPagination'

import { defaults, type CarouselProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Carousel',
  inheritAttrs: false
})

const emits = defineEmits<CarouselEmits>()
const props = withDefaults(defineProps<CarouselProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-carousel': true,
    'd1-carousel--vertical': props.vertical,
    'd1-carousel--bleed': props.bleed,
    [`d1-carousel--snap--${props.snap}`]: inArray(propsValues.snap, props.snap),
    [`d1-carousel--snapAlign--${props.snapAlign}`]: inArray(propsValues.snapAlign, props.snapAlign),
    [`d1-carousel--snapStop--${props.snapStop}`]: inArray(propsValues.snapStop, props.snapStop),
    [`d1-carousel--arrowsPosition--${props.arrowsPosition}`]: inArray(propsValues.arrowsPosition, props.arrowsPosition),
    [`d1-carousel--paginationPosition--${props.paginationPosition}`]: inArray(propsValues.paginationPosition, props.paginationPosition),
    [`d1-carousel--align--${props.align}`]: inArray(propsValues.align, props.align),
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

const design = new CarouselDesign(
  'd1.carousel',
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
defineSlots<CarouselSlots>()
defineExpose(design.expose())
</script>
