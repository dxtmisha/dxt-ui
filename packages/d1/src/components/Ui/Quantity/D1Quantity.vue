<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  QuantityDesign,
  type QuantityEmits,
  type QuantitySlots
} from '@dxtmisha/constructor/Quantity'

import { D1Button } from '../Button'
import { D1FormattedNumber } from '../FormattedNumber'
import { D1Mask } from '../Mask'

import { defaults, type QuantityProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Quantity',
  inheritAttrs: false
})

const emits = defineEmits<QuantityEmits>()
const props = withDefaults(defineProps<QuantityProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-quantity': true,
    'd1-quantity--disabled': props.disabled,
    'd1-quantity--readonly': props.readonly,
    'd1-quantity--alwaysOpen': props.alwaysOpen,
    'd1-quantity--editable': props.editable,
    'd1-quantity--block': props.block,
    [`d1-quantity--size--${props.size}`]: inArray(propsValues.size, props.size),
    'd1-quantity--roundedFull': props.roundedFull,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new QuantityDesign(
  'd1.quantity',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      formattedNumber: D1FormattedNumber,
      mask: D1Mask
    },
    compMod: {
      add: computed(() => ({
        size: props.size,
        roundedFull: props.roundedFull,
        palette: props.palette
      })),
      decrement: computed(() => ({
        size: props.size,
        roundedFull: props.roundedFull,
        palette: props.palette,
        secondary: true
      })),
      increment: computed(() => ({
        size: props.size,
        roundedFull: props.roundedFull,
        palette: props.palette,
        secondary: true
      }))
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<QuantitySlots>()
defineExpose(design.expose())
</script>
