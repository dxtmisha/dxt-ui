<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlSearchDesign,
  type MapControlSearchEmits,
  type MapControlSearchSlots
} from '@dxtmisha/constructor/MapControlSearch'

import { D1InputPlace } from '../InputPlace'

import { defaults, type MapControlSearchProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControlSearch',
  inheritAttrs: false
})

const emits = defineEmits<MapControlSearchEmits>()
const props = withDefaults(defineProps<MapControlSearchProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControlSearch': true,
    'd1-mapControlSearch--disabled': props.disabled
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new MapControlSearchDesign(
  'd1.mapControlSearch',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      inputPlace: D1InputPlace
    },
    compMod: {
      inputPlace: {
        fieldAttrs: {
          size: 'sm' as const,
          block: true
        }
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlSearchSlots>()
defineExpose(design.expose())
</script>
