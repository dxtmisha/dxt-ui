<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  GalleryThumbnailsDesign,
  type GalleryThumbnailsEmits,
  type GalleryThumbnailsSlots
} from '@dxtmisha/constructor/GalleryThumbnails'

import { D1Image } from '../Image'

import { defaults, type GalleryThumbnailsProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1GalleryThumbnails',
  inheritAttrs: false
})

const emits = defineEmits<GalleryThumbnailsEmits>()
const props = withDefaults(defineProps<GalleryThumbnailsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-galleryThumbnails': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new GalleryThumbnailsDesign(
  'd1.galleryThumbnails',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      image: D1Image
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<GalleryThumbnailsSlots>()
defineExpose(design.expose())
</script>
