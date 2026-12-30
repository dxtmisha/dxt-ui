<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlGeolocationDesign,
  type MapControlGeolocationEmits,
  type MapControlGeolocationSlots
} from '@dxtmisha/constructor/MapControlGeolocation'

import { D1Button } from '../Button'

import { defaults, type MapControlGeolocationProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControlGeolocation',
  inheritAttrs: false
})

const emits = defineEmits<MapControlGeolocationEmits>()
const props = withDefaults(defineProps<MapControlGeolocationProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControlGeolocation': true,
    'd1-mapControlGeolocation--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapControlGeolocationDesign(
  'd1.mapControlGeolocation',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button
    },
    compMod: {
      geolocation: {
        text: true,
        size: 'xs' as const,
        hasLabelMinWidth: false
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlGeolocationSlots>()
defineExpose(design.expose())
</script>
