<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  PricingCardDesign,
  type PricingCardEmits,
  type PricingCardSlots
} from '@dxtmisha/constructor/PricingCard'

import { D1Actions } from '../Actions'
import { D1Badge } from '../Badge'
import { D1Icon } from '../Icon'
import { D1Price } from '../Price'

import { defaults, type PricingCardProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1PricingCard',
  inheritAttrs: false
})

const emits = defineEmits<PricingCardEmits>()
const props = withDefaults(defineProps<PricingCardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-pricingCard': true,
    'd1-pricingCard--featured': props.featured,
    [`d1-pricingCard--align--${props.align}`]: inArray(propsValues.align, props.align)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

// Actions inside a card do not need the page indents. The buttons take the whole width of the card
const actionsMod = computed(() => ({ paddingByIndent: false, align: 'block' as const }))

// The badge stays in the flow of the card and does not stick out of it
const badgeMod = computed(() => ({ overlap: 'static' as const }))

const design = new PricingCardDesign(
  'd1.pricingCard',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      badge: D1Badge,
      icon: D1Icon,
      price: D1Price
    },
    compMod: {
      actions: actionsMod,
      badge: badgeMod,
      icon: {
        size: 'xs'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<PricingCardSlots>()
defineExpose(design.expose())
</script>
