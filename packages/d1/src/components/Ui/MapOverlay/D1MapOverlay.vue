<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapOverlayDesign,
  type MapOverlayEmits,
  type MapOverlaySlots
} from '@dxtmisha/constructor/MapOverlay'

import { defaults, type MapOverlayProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapOverlay',
  inheritAttrs: false
})

const emits = defineEmits<MapOverlayEmits>()
const props = withDefaults(defineProps<MapOverlayProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapOverlay': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapOverlayDesign(
  'd1.mapOverlay',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapOverlaySlots>()
defineExpose(design.expose())
</script>
