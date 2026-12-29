<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  GalleryDesign,
  type GalleryEmits,
  type GallerySlots
} from '@dxtmisha/constructor/Gallery'

import { D1Button } from '../Button'
import { D1Carousel } from '../Carousel'
import { D1CollageBar } from '../CollageBar'
import { D1GalleryThumbnails } from '../GalleryThumbnails'
import { D1Icon } from '../Icon'
import { D1ImageZoom } from '../ImageZoom'
import { D1Window } from '../Window'

import { defaults, type GalleryProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Gallery',
  inheritAttrs: false
})

const emits = defineEmits<GalleryEmits>()
const props = withDefaults(defineProps<GalleryProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-gallery': true
    // :classes-values [!] System label / Системная метка
  },
  // The viewer is always dark: the image lies on black in both themes
  // The token entry replaces the constructor class, so it is listed again
  body: {
    'd1-gallery__body': true,
    'd1-dark': true
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({
  roundedFull: true,
  secondary: true,
  blur: true,
  size: 'sm' as const
}))

const design = new GalleryDesign(
  'd1.gallery',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      carousel: D1Carousel,
      collageBar: D1CollageBar,
      galleryThumbnails: D1GalleryThumbnails,
      icon: D1Icon,
      imageZoom: D1ImageZoom,
      window: D1Window
    },
    compMod: {
      zoomOut: buttonMod,
      zoomReset: buttonMod,
      zoomIn: buttonMod,
      download: buttonMod,
      hide: buttonMod,
      close: buttonMod,
      collageBar: {
        textAlign: 'center'
      },
      carousel: {
        buttonPreviousAttrs: { blur: true },
        buttonNextAttrs: { blur: true }
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<GallerySlots>()
defineExpose(design.expose())
</script>
