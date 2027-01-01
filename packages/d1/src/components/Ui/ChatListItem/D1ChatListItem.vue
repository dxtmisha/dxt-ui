<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatListItemDesign,
  type ChatListItemEmits,
  type ChatListItemSlots
} from '@dxtmisha/constructor/ChatListItem'

import { D1Avatar } from '../Avatar'
import { D1Badge } from '../Badge'

import { defaults, type ChatListItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatListItem',
  inheritAttrs: false
})

const emits = defineEmits<ChatListItemEmits>()
const props = withDefaults(defineProps<ChatListItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatListItem': true,
    'd1-chatListItem--focus': props.focus,
    'd1-chatListItem--disabled': props.disabled,
    'd1-chatListItem--selected': props.selected,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatListItemDesign(
  'd1.chatListItem',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      avatar: D1Avatar,
      badge: D1Badge
    },
    compMod: {
      badge: {
        overlap: 'static',
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatListItemSlots>()
defineExpose(design.expose())
</script>
