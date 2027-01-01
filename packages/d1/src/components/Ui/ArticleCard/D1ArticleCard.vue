<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ArticleCardDesign,
  type ArticleCardEmits,
  type ArticleCardSlots
} from '@dxtmisha/constructor/ArticleCard'

import { D1Actions } from '../Actions'
import { D1ArticleMeta } from '../ArticleMeta'
import { D1CardMedia } from '../CardMedia'

import { defaults, type ArticleCardProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ArticleCard',
  inheritAttrs: false
})

const emits = defineEmits<ArticleCardEmits>()
const props = withDefaults(defineProps<ArticleCardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-articleCard': true,
    'd1-articleCard--horizontal': props.horizontal,
    'd1-articleCard--featured': props.featured,
    'd1-articleCard--stretched': props.stretched
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const actionsMod = computed(() => ({ paddingByIndent: false, align: 'right' as const }))
const cardMediaMod = computed(() => ({ inheritRounded: true }))

const design = new ArticleCardDesign(
  'd1.articleCard',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      articleMeta: D1ArticleMeta,
      cardMedia: D1CardMedia
    },
    compMod: {
      actions: actionsMod,
      cardMedia: cardMediaMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ArticleCardSlots>()
defineExpose(design.expose())
</script>
