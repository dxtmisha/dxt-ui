<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatListDesign,
  type ChatListEmits,
  type ChatListSlots
} from '@dxtmisha/constructor/ChatList'

import { D1ChatListItem } from '../ChatListItem'

import { defaults, type ChatListProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatList',
  inheritAttrs: false
})

const emits = defineEmits<ChatListEmits>()
const props = withDefaults(defineProps<ChatListProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatList': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatListDesign(
  'd1.chatList',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      chatListItem: D1ChatListItem
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatListSlots>()
defineExpose(design.expose())
</script>
