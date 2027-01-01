<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ArticleContentDesign,
  type ArticleContentEmits,
  type ArticleContentSlots
} from '@dxtmisha/constructor/ArticleContent'

import { defaults, type ArticleContentProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ArticleContent',
  inheritAttrs: false
})

const emits = defineEmits<ArticleContentEmits>()
const props = withDefaults(defineProps<ArticleContentProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-articleContent': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ArticleContentDesign(
  'd1.articleContent',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<ArticleContentSlots>()
defineExpose(design.expose())
</script>
