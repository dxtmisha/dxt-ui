<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatReactionsDesign,
  type ChatReactionsEmits,
  type ChatReactionsSlots
} from '@dxtmisha/constructor/ChatReactions'

import { D1Button } from '../Button'
import { D1Chip } from '../Chip'

import { defaults, type ChatReactionsProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatReactions',
  inheritAttrs: false
})

const emits = defineEmits<ChatReactionsEmits>()
const props = withDefaults(defineProps<ChatReactionsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatReactions': true,
    'd1-chatReactions--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatReactionsDesign(
  'd1.chatReactions',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      chip: D1Chip
    },
    compMod: {
      button: {
        text: true,
        roundedFull: true,
        size: 'sm',
        palette: 'neutral'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatReactionsSlots>()
defineExpose(design.expose())
</script>
