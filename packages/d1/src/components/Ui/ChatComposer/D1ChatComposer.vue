<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ChatComposerDesign,
  type ChatComposerEmits,
  type ChatComposerSlots
} from '@dxtmisha/constructor/ChatComposer'

import { D1Button } from '../Button'
import { D1ChatQuote } from '../ChatQuote'
import { D1InputFileItem } from '../InputFileItem'
import { D1TextareaAutosize } from '../TextareaAutosize'

import { defaults, type ChatComposerProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ChatComposer',
  inheritAttrs: false
})

const emits = defineEmits<ChatComposerEmits>()
const props = withDefaults(defineProps<ChatComposerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-chatComposer': true,
    'd1-chatComposer--disabled': props.disabled,
    'd1-chatComposer--quoteInline': props.quoteInline,
    'd1-chatComposer--streaming': props.streaming,
    'd1-chatComposer--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ChatComposerDesign(
  'd1.chatComposer',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      chatQuote: D1ChatQuote,
      inputFileItem: D1InputFileItem,
      textareaAutosize: D1TextareaAutosize
    },
    compMod: {
      attachButton: {
        text: true,
        roundedFull: true,
        size: 'sm'
      },
      submitButton: {
        primary: true,
        roundedFull: true,
        size: 'sm'
      },
      textareaAutosize: {
        height: 'auto'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ChatComposerSlots>()
defineExpose(design.expose())
</script>
