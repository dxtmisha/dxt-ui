<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatQuoteDesign,
  type ChatQuoteEmits,
  type ChatQuoteSlots
} from '@dxtmisha/constructor/ChatQuote'

import { D1Button } from '../Button'
import { D1Icon } from '../Icon'

import { defaults, type ChatQuoteProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatQuote',
  inheritAttrs: false
})

const emits = defineEmits<ChatQuoteEmits>()
const props = withDefaults(defineProps<ChatQuoteProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatQuote': true,
    'd1-chatQuote--disabled': props.disabled,
    'd1-chatQuote--inline': props.inline,
    'd1-chatQuote--clickable': props.clickable,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatQuoteDesign(
  'd1.chatQuote',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      icon: D1Icon
    },
    compMod: {
      remove: {
        text: true,
        roundedFull: true,
        size: 'xs'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatQuoteSlots>()
defineExpose(design.expose())
</script>
