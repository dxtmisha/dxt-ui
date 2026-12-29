<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SwatchDesign,
  type SwatchEmits,
  type SwatchSlots
} from '@dxtmisha/constructor/Swatch'

import { D1Icon } from '../Icon'
import { D1Image } from '../Image'

import { defaults, type SwatchProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Swatch',
  inheritAttrs: false
})

const emits = defineEmits<SwatchEmits>()
const props = withDefaults(defineProps<SwatchProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-swatch': true,
    [`d1-swatch--shape--${props.shape}`]: inArray(propsValues.shape, props.shape),
    'd1-swatch--wrap': props.wrap,
    'd1-swatch--disabled': props.disabled,
    'd1-swatch--readonly': props.readonly,
    [`d1-swatch--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SwatchDesign(
  'd1.swatch',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon,
      image: D1Image
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SwatchSlots>()
defineExpose(design.expose())
</script>
