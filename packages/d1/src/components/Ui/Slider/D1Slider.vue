<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  SliderDesign,
  type SliderEmits,
  type SliderSlots
} from '@dxtmisha/constructor/Slider'

import { D1Ripple } from '../Ripple'

import { defaults, type SliderProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Slider',
  inheritAttrs: false
})

const emits = defineEmits<SliderEmits>()
const props = withDefaults(defineProps<SliderProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-slider': true,
    'd1-slider--selected': props.selected,
    'd1-slider--disabled': props.disabled,
    'd1-slider--vertical': props.vertical,
    [`d1-slider--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SliderDesign(
  'd1.slider',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      ripple: D1Ripple
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SliderSlots>()
defineExpose(design.expose())
</script>
