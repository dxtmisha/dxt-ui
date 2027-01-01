<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CommentDesign,
  type CommentEmits,
  type CommentSlots
} from '@dxtmisha/constructor/Comment'

import { D1Avatar } from '../Avatar'
import { D1Button } from '../Button'
import { D1Rating } from '../Rating'

import { defaults, type CommentProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Comment',
  inheritAttrs: false
})

const emits = defineEmits<CommentEmits>()
const props = withDefaults(defineProps<CommentProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-comment': true,
    'd1-comment--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CommentDesign(
  'd1.comment',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      avatar: D1Avatar,
      button: D1Button,
      rating: D1Rating
    },
    compMod: {
      avatar: {
        size: 'sm'
      },
      commentLike: computed(() => ({
        text: true,
        roundedFull: true,
        size: 'xs',
        hasLabelMinWidth: false,
        palette: props.liked ? undefined : 'neutral'
      })),
      commentReply: {
        text: true,
        roundedFull: true,
        size: 'xs',
        hasLabelMinWidth: false,
        palette: 'neutral'
      },
      commentEdit: {
        text: true,
        roundedFull: true,
        size: 'xs',
        hasLabelMinWidth: false,
        palette: 'neutral'
      },
      commentRemove: {
        text: true,
        roundedFull: true,
        size: 'xs',
        hasLabelMinWidth: false,
        palette: 'neutral'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CommentSlots>()
defineExpose(design.expose())
</script>
