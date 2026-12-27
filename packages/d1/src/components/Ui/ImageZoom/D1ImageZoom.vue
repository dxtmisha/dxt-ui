<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ImageZoomDesign,
  type ImageZoomEmits,
  type ImageZoomSlots
} from '@dxtmisha/constructor/ImageZoom'

import { D1Button } from '../Button'
import { D1Image } from '../Image'

import { defaults, type ImageZoomProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ImageZoom',
  inheritAttrs: false
})

const emits = defineEmits<ImageZoomEmits>()
const props = withDefaults(defineProps<ImageZoomProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-imageZoom': true,
    'd1-imageZoom--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({
  roundedFull: true,
  primary: true,
  size: 'sm' as const
}))

const design = new ImageZoomDesign(
  'd1.imageZoom',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      image: D1Image
    },
    compMod: {
      zoomOut: buttonMod,
      zoomReset: buttonMod,
      zoomIn: buttonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ImageZoomSlots>()
defineExpose(design.expose())
</script>
