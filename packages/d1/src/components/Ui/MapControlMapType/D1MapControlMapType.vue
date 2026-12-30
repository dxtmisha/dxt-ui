<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  MapControlMapTypeDesign,
  type MapControlMapTypeEmits,
  type MapControlMapTypeSlots
} from '@dxtmisha/constructor/MapControlMapType'

import { D1Button } from '../Button'
import { D1Menu } from '../Menu'

import { defaults, type MapControlMapTypeProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1MapControlMapType',
  inheritAttrs: false
})

const emits = defineEmits<MapControlMapTypeEmits>()
const props = withDefaults(defineProps<MapControlMapTypeProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-mapControlMapType': true,
    [`d1-mapControlMapType--direction--${props.direction}`]: inArray(propsValues.direction, props.direction),
    'd1-mapControlMapType--disabled': props.disabled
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

const design = new MapControlMapTypeDesign(
  'd1.mapControlMapType',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      menu: D1Menu
    },
    compMod: {
      'mapTypeTrigger': buttonMod,
      'mapType-roadmap': buttonMod,
      'mapType-satellite': buttonMod,
      'mapType-hybrid': buttonMod,
      'mapType-terrain': buttonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<MapControlMapTypeSlots>()
defineExpose(design.expose())
</script>
