<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  StepsDesign,
  type StepsEmits,
  type StepsSlots
} from '@dxtmisha/constructor/Steps'

import { D1Icon } from '../Icon'

import { defaults, type StepsProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Steps',
  inheritAttrs: false
})

const emits = defineEmits<StepsEmits>()
const props = withDefaults(defineProps<StepsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-steps': true,
    [`d1-steps--direction--${props.direction}`]: inArray(propsValues.direction, props.direction),
    [`d1-steps--labelPlacement--${props.labelPlacement}`]: inArray(propsValues.labelPlacement, props.labelPlacement),
    'd1-steps--clickable': props.clickable,
    'd1-steps--dot': props.dot,
    'd1-steps--disabled': props.disabled,
    'd1-steps--readonly': props.readonly,
    [`d1-steps--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new StepsDesign(
  'd1.steps',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<StepsSlots>()
defineExpose(design.expose())
</script>
