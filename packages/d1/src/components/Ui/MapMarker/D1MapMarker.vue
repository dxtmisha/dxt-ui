<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapMarkerDesign,
  type MapMarkerEmits,
  type MapMarkerSlots
} from '@dxtmisha/constructor/MapMarker'

import { defaults, type MapMarkerProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapMarker',
  inheritAttrs: false
})

const emits = defineEmits<MapMarkerEmits>()
const props = withDefaults(defineProps<MapMarkerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapMarker': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapMarkerDesign(
  'd1.mapMarker',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapMarkerSlots>()
defineExpose(design.expose())
</script>
