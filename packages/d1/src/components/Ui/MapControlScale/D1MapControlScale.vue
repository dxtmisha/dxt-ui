<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlScaleDesign,
  type MapControlScaleEmits,
  type MapControlScaleSlots
} from '@dxtmisha/constructor/MapControlScale'

import { defaults, type MapControlScaleProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControlScale',
  inheritAttrs: false
})

const emits = defineEmits<MapControlScaleEmits>()
const props = withDefaults(defineProps<MapControlScaleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControlScale': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapControlScaleDesign(
  'd1.mapControlScale',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlScaleSlots>()
defineExpose(design.expose())
</script>
