<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlsDesign,
  type MapControlsEmits,
  type MapControlsSlots
} from '@dxtmisha/constructor/MapControls'

import { D1Button } from '../Button'
import { D1MapControlGeolocation } from '../MapControlGeolocation'
import { D1MapControlMapType } from '../MapControlMapType'
import { D1MapControlScale } from '../MapControlScale'
import { D1MapControlZoom } from '../MapControlZoom'

import { defaults, type MapControlsProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControls',
  inheritAttrs: false
})

const emits = defineEmits<MapControlsEmits>()
const props = withDefaults(defineProps<MapControlsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControls': true,
    [`d1-mapControls--position--${props.position}`]: inArray(propsValues.position, props.position),
    [`d1-mapControls--direction--${props.direction}`]: inArray(propsValues.direction, props.direction),
    'd1-mapControls--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const actionButtonMod = {
  secondary: true,
  blur: true,
  size: 'xs' as const,
  hasLabelMinWidth: false
}

const design = new MapControlsDesign(
  'd1.mapControls',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      mapControlZoom: D1MapControlZoom,
      mapControlGeolocation: D1MapControlGeolocation,
      mapControlMapType: D1MapControlMapType,
      mapControlScale: D1MapControlScale
    },
    compMod: {
      fitMarkers: actionButtonMod,
      fullscreen: actionButtonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlsSlots>()
defineExpose(design.expose())
</script>
