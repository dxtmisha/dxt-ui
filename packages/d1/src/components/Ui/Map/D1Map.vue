<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapDesign,
  type MapEmits,
  type MapSlots
} from '@dxtmisha/constructor/Map'

import { D1Button } from '../Button'
import { D1Icon } from '../Icon'
import { D1MapControlGeolocation } from '../MapControlGeolocation'
import { D1MapControlMapType } from '../MapControlMapType'
import { D1MapControls } from '../MapControls'
import { D1MapControlScale } from '../MapControlScale'
import { D1MapControlSearch } from '../MapControlSearch'
import { D1MapControlZoom } from '../MapControlZoom'
import { D1Progress } from '../Progress'

import { defaults, type MapProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Map',
  inheritAttrs: false
})

const emits = defineEmits<MapEmits>()
const props = withDefaults(defineProps<MapProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-map': true,
    [`d1-map--aspectRatio--${props.aspectRatio}`]: inArray(propsValues.aspectRatio, props.aspectRatio),
    'd1-map--disabled': props.disabled,
    [`d1-map--rounded--${props.rounded}`]: inArray(propsValues.rounded, props.rounded),
    'd1-map--bordered': props.bordered,
    'd1-map--elevated': props.elevated,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapDesign(
  'd1.map',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      icon: D1Icon,
      progress: D1Progress,
      mapControls: D1MapControls,
      mapControlZoom: D1MapControlZoom,
      mapControlGeolocation: D1MapControlGeolocation,
      mapControlMapType: D1MapControlMapType,
      mapControlScale: D1MapControlScale,
      mapControlSearch: D1MapControlSearch
    },
    compMod: {
      retryButton: {
        secondary: true,
        size: 'sm' as const
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapSlots>()
defineExpose(design.expose())
</script>
