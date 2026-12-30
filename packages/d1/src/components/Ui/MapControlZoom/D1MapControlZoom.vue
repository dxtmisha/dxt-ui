<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlZoomDesign,
  type MapControlZoomEmits,
  type MapControlZoomSlots
} from '@dxtmisha/constructor/MapControlZoom'

import { D1Button } from '../Button'

import { defaults, type MapControlZoomProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControlZoom',
  inheritAttrs: false
})

const emits = defineEmits<MapControlZoomEmits>()
const props = withDefaults(defineProps<MapControlZoomProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControlZoom': true,
    [`d1-mapControlZoom--direction--${props.direction}`]: inArray(propsValues.direction, props.direction),
    'd1-mapControlZoom--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = {
  text: true,
  size: 'xs' as const,
  hasLabelMinWidth: false
}

const design = new MapControlZoomDesign(
  'd1.mapControlZoom',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button
    },
    compMod: {
      zoomIn: buttonMod,
      zoomOut: buttonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlZoomSlots>()
defineExpose(design.expose())
</script>
