<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CartItemDesign,
  type CartItemEmits,
  type CartItemSlots
} from '@dxtmisha/constructor/CartItem'

import { D1Button } from '../Button'
import { D1Cell } from '../Cell'
import { D1Checkbox } from '../Checkbox'
import { D1Image } from '../Image'
import { D1Price } from '../Price'
import { D1Quantity } from '../Quantity'

import { defaults, type CartItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CartItem',
  inheritAttrs: false
})

const emits = defineEmits<CartItemEmits>()
const props = withDefaults(defineProps<CartItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-cartItem': true,
    'd1-cartItem--compact': props.compact,
    'd1-cartItem--disabled': props.disabled,
    'd1-cartItem--readonly': props.readonly,
    'd1-cartItem--selected': props.selected,
    'd1-cartItem--unavailable': props.unavailable,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CartItemDesign(
  'd1.cartItem',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      cell: D1Cell,
      checkbox: D1Checkbox,
      image: D1Image,
      price: D1Price,
      quantity: D1Quantity
    },
    compMod: {
      cell: computed(() => ({
        padding: props.compact ? 'sm' : 'md',
        palette: props.palette
      })),
      quantity: computed(() => ({
        size: 'sm',
        palette: props.palette
      })),
      favorite: computed(() => ({
        size: 'sm',
        text: true,
        roundedFull: true,
        palette: props.favorite ? 'red' : props.palette
      })),
      remove: computed(() => ({
        size: 'sm',
        text: true,
        roundedFull: true,
        palette: props.palette
      }))
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CartItemSlots>()
defineExpose(design.expose())
</script>
