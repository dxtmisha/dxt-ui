<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CommentListDesign,
  type CommentListEmits,
  type CommentListSlots
} from '@dxtmisha/constructor/CommentList'

import { D1Comment } from '../Comment'

import { defaults, type CommentListProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CommentList',
  inheritAttrs: false
})

const emits = defineEmits<CommentListEmits>()
const props = withDefaults(defineProps<CommentListProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-commentList': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CommentListDesign(
  'd1.commentList',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      comment: D1Comment
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CommentListSlots>()
defineExpose(design.expose())
</script>
