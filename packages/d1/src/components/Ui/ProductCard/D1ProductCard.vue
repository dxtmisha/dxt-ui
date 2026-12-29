<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ProductCardDesign,
  type ProductCardEmits,
  type ProductCardSlots
} from '@dxtmisha/constructor/ProductCard'

import { D1Actions } from '../Actions'
import { D1CardMedia } from '../CardMedia'
import { D1Price } from '../Price'
import { D1Rating } from '../Rating'

import { defaults, type ProductCardProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ProductCard',
  inheritAttrs: false
})

const emits = defineEmits<ProductCardEmits>()
const props = withDefaults(defineProps<ProductCardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-productCard': true,
    'd1-productCard--horizontal': props.horizontal,
    'd1-productCard--stretched': props.stretched,
    'd1-productCard--unavailable': props.unavailable
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

// Actions inside a card do not need the page indents
const actionsMod = computed(() => ({ paddingByIndent: false, align: 'right' as const }))

// The media takes the corners of the card
const cardMediaMod = computed(() => ({ inheritRounded: true }))

const design = new ProductCardDesign(
  'd1.productCard',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      cardMedia: D1CardMedia,
      price: D1Price,
      rating: D1Rating
    },
    compMod: {
      actions: actionsMod,
      cardMedia: cardMediaMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ProductCardSlots>()
defineExpose(design.expose())
</script>
