<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatChoicesDesign,
  type ChatChoicesEmits,
  type ChatChoicesSlots
} from '@dxtmisha/constructor/ChatChoices'

import { D1Button } from '../Button'
import { D1Icon } from '../Icon'

import { defaults, type ChatChoicesProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatChoices',
  inheritAttrs: false
})

const emits = defineEmits<ChatChoicesEmits>()
const props = withDefaults(defineProps<ChatChoicesProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatChoices': true,
    'd1-chatChoices--disabled': props.disabled,
    [`d1-chatChoices--mode--${props.mode}`]: inArray(propsValues.mode, props.mode),
    'd1-chatChoices--resolved': props.resolved,
    'd1-chatChoices--compact': props.compact,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatChoicesDesign(
  'd1.chatChoices',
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
      buttonConfirm: {
        primary: true,
        size: 'sm'
      },
      buttonCancel: {
        outline: true,
        size: 'sm'
      },
      buttonCustom: {
        text: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatChoicesSlots>()
defineExpose(design.expose())
</script>
