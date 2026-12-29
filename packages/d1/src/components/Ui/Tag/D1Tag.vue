<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TagDesign,
  type TagEmits,
  type TagSlots
} from '@dxtmisha/constructor/Tag'

import { D1Icon } from '../Icon'

import { defaults, type TagProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Tag',
  inheritAttrs: false
})

const emits = defineEmits<TagEmits>()
const props = withDefaults(defineProps<TagProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-tag': true,
    'd1-tag--disabled': props.disabled,
    'd1-tag--dot': props.dot,
    'd1-tag--closable': props.closable,
    'd1-tag--hide': props.hide,
    'd1-tag--tonal': props.tonal && !props.primary && !props.outline,
    'd1-tag--primary': props.primary,
    'd1-tag--outline': props.outline,
    [`d1-tag--size--${props.size}`]: inArray(propsValues.size, props.size),
    'd1-tag--roundedFull': props.roundedFull,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new TagDesign(
  'd1.tag',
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
defineSlots<TagSlots>()
defineExpose(design.expose())
</script>
