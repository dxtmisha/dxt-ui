<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ArticleMetaDesign,
  type ArticleMetaEmits,
  type ArticleMetaSlots
} from '@dxtmisha/constructor/ArticleMeta'

import { D1FormattedDate } from '../FormattedDate'
import { D1Image } from '../Image'

import { defaults, type ArticleMetaProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ArticleMeta',
  inheritAttrs: false
})

const emits = defineEmits<ArticleMetaEmits>()
const props = withDefaults(defineProps<ArticleMetaProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-articleMeta': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ArticleMetaDesign(
  'd1.articleMeta',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      formattedDate: D1FormattedDate,
      image: D1Image
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ArticleMetaSlots>()
defineExpose(design.expose())
</script>
