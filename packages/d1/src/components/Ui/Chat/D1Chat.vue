<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatDesign,
  type ChatEmits,
  type ChatSlots
} from '@dxtmisha/constructor/Chat'

import { D1Badge } from '../Badge'
import { D1Button } from '../Button'
import { D1ChatComposer } from '../ChatComposer'
import { D1ChatMessage } from '../ChatMessage'
import { D1Scrollbar } from '../Scrollbar'

import { defaults, type ChatProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Chat',
  inheritAttrs: false
})

const emits = defineEmits<ChatEmits>()
const props = withDefaults(defineProps<ChatProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chat': true,
    [`d1-chat--layout--${props.layout}`]: inArray(propsValues.layout, props.layout),
    'd1-chat--compact': props.compact,
    'd1-chat--bordered': props.bordered,
    'd1-chat--fullHeight': props.fullHeight,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatDesign(
  'd1.chat',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      badge: D1Badge,
      button: D1Button,
      chatComposer: D1ChatComposer,
      chatMessage: D1ChatMessage,
      scrollbar: D1Scrollbar
    },
    compMod: {
      badge: {
        overlap: 'circular',
        size: 'sm'
      },
      scrollBottomButton: {
        secondary: true,
        roundedFull: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatSlots>()
defineExpose(design.expose())
</script>
