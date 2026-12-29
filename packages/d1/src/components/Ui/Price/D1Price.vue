<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  PriceDesign,
  type PriceEmits,
  type PriceSlots
} from '@dxtmisha/constructor/Price'

import { D1FormattedNumber } from '../FormattedNumber'

import { defaults, type PriceProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Price',
  inheritAttrs: false
})

const emits = defineEmits<PriceEmits>()
const props = withDefaults(defineProps<PriceProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-price': true,
    'd1-price--vertical': props.vertical,
    [`d1-price--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-price--container--${props.container}`]: inArray(propsValues.container, props.container)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new PriceDesign(
  'd1.price',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      formattedNumber: D1FormattedNumber
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<PriceSlots>()
defineExpose(design.expose())
</script>
