<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TimelineDesign,
  type TimelineEmits,
  type TimelineSlots
} from '@dxtmisha/constructor/Timeline'

import { D1Icon } from '../Icon'

import { defaults, type TimelineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Timeline',
  inheritAttrs: false
})

const emits = defineEmits<TimelineEmits>()
const props = withDefaults(defineProps<TimelineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-timeline': true,
    [`d1-timeline--direction--${props.direction}`]: inArray(propsValues.direction, props.direction),
    [`d1-timeline--align--${props.align}`]: inArray(propsValues.align, props.align),
    'd1-timeline--compact': props.compact,
    [`d1-timeline--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new TimelineDesign(
  'd1.timeline',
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
defineSlots<TimelineSlots>()
defineExpose(design.expose())
</script>
