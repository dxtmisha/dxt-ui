<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  CardMediaDesign,
  type CardMediaEmits,
  type CardMediaSlots
} from '@dxtmisha/constructor/CardMedia'

import { D1Actions } from '../Actions'
import { D1Badge } from '../Badge'
import { D1Carousel } from '../Carousel'
import { D1Image } from '../Image'

import { defaults, propsValues, type CardMediaProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CardMedia',
  inheritAttrs: false
})

const emits = defineEmits<CardMediaEmits>()
const props = withDefaults(defineProps<CardMediaProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-cardMedia': true,
    [`d1-cardMedia--badgesDirection--${props.badgesDirection}`]: inArray(propsValues.badgesDirection, props.badgesDirection),
    'd1-cardMedia--inheritRounded': props.inheritRounded
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

// Actions over the media: no page indents, small round blurred buttons
const actionsMod = computed(() => ({
  paddingByIndent: false,
  buttonAttrs: { size: 'sm', blur: true, roundedFull: true }
}))

// A card is too small for arrows, the pagination lies over the image
const carouselMod = computed(() => ({
  showArrows: false,
  paginationPosition: 'inside'
}))

const design = new CardMediaDesign(
  'd1.cardMedia',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      badge: D1Badge,
      carousel: D1Carousel,
      image: D1Image
    },
    compMod: {
      actions: actionsMod,
      carousel: carouselMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CardMediaSlots>()
defineExpose(design.expose())
</script>
