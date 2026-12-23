<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  LinkDesign,
  type LinkEmits,
  type LinkSlots
} from '@dxtmisha/constructor/Link'

import D1Icon from '../Icon/D1Icon.vue'

import { defaults, type LinkProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Link',
  inheritAttrs: false
})

const emits = defineEmits<LinkEmits>()
const props = withDefaults(defineProps<LinkProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-link': true,
    'd1-link--focus': props.focus,
    'd1-link--disabled': props.disabled,
    'd1-link--selected': props.selected,
    'd1-link--readonly': props.readonly,
    'd1-link--underline': props.underline,
    [`d1-link--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new LinkDesign(
  'd1.link',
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
defineSlots<LinkSlots>()
defineExpose(design.expose())
</script>
