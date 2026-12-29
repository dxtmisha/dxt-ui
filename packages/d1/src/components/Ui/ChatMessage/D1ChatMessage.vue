<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatMessageDesign,
  type ChatMessageEmits,
  type ChatMessageSlots
} from '@dxtmisha/constructor/ChatMessage'

import { D1Avatar } from '../Avatar'
import { D1Badge } from '../Badge'
import { D1Button } from '../Button'
import { D1ChatChoices } from '../ChatChoices'
import { D1ChatQuote } from '../ChatQuote'
import { D1Icon } from '../Icon'
import { D1InputFileItem } from '../InputFileItem'

import { defaults, type ChatMessageProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatMessage',
  inheritAttrs: false
})

const emits = defineEmits<ChatMessageEmits>()
const props = withDefaults(defineProps<ChatMessageProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatMessage': true,
    [`d1-chatMessage--role--${props.role}`]: inArray(propsValues.role, props.role),
    [`d1-chatMessage--layout--${props.layout}`]: inArray(propsValues.layout, props.layout),
    [`d1-chatMessage--status--${props.status}`]: inArray(propsValues.status, props.status),
    'd1-chatMessage--grouped': props.grouped,
    'd1-chatMessage--highlighted': props.highlighted,
    'd1-chatMessage--selected': props.selected,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatMessageDesign(
  'd1.chatMessage',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      avatar: D1Avatar,
      badge: D1Badge,
      button: D1Button,
      chatChoices: D1ChatChoices,
      chatQuote: D1ChatQuote,
      icon: D1Icon,
      inputFileItem: D1InputFileItem
    },
    compMod: {
      avatar: {
        size: 'sm'
      },
      badge: {
        overlap: 'static',
        secondary: true,
        size: 'sm'
      },
      button: {
        text: true,
        roundedFull: true,
        size: 'xs',
        palette: 'neutral'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatMessageSlots>()
defineExpose(design.expose())
</script>
