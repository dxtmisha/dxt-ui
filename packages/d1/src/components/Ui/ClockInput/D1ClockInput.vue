<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ClockInputDesign,
  type ClockInputEmits,
  type ClockInputSlots
} from '@dxtmisha/constructor/ClockInput'

import { D1ClockPeriod } from '../ClockPeriod'

import { defaults, type ClockInputProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1ClockInput',
  inheritAttrs: false
})

const emits = defineEmits<ClockInputEmits>()
const props = withDefaults(defineProps<ClockInputProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-clockInput': true,
    'd1-clockInput--disabled': props.disabled,
    'd1-clockInput--readonly': props.readonly,
    [`d1-clockInput--mode--${props.mode}`]: inArray(propsValues.mode, props.mode),
    [`d1-clockInput--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ClockInputDesign(
  'd1.clockInput',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      clockPeriod: D1ClockPeriod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ClockInputSlots>()
defineExpose(design.expose())
</script>
