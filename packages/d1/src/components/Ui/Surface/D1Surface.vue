<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SurfaceDesign,
  type SurfaceEmits,
  type SurfaceSlots
} from '@dxtmisha/constructor/Surface'

import { D1Cell } from '../Cell'

import { defaults, type SurfaceProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Surface',
  inheritAttrs: false
})

const emits = defineEmits<SurfaceEmits>()
const props = withDefaults(defineProps<SurfaceProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-surface': true,
    'd1-surface--blur': props.blur
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SurfaceDesign(
  'd1.surface',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      cell: D1Cell
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SurfaceSlots>()
defineExpose(design.expose())
</script>
