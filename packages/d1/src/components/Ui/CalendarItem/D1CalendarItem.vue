<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarItemDesign,
  type CalendarItemEmits,
  type CalendarItemSlots
} from '@dxtmisha/constructor/CalendarItem'

import { D1Ripple } from '../Ripple'

import { defaults, type CalendarItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarItem',
  inheritAttrs: false
})

const emits = defineEmits<CalendarItemEmits>()
const props = withDefaults(defineProps<CalendarItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarItem': true,
    'd1-calendarItem--selected': props.selected,
    'd1-calendarItem--today': props.today,
    'd1-calendarItem--rangeStart': props.rangeStart,
    'd1-calendarItem--rangeEnd': props.rangeEnd,
    'd1-calendarItem--inRange': props.inRange,
    'd1-calendarItem--inHoverRange': props.inHoverRange,
    'd1-calendarItem--hoverStart': props.hoverStart,
    'd1-calendarItem--hoverEnd': props.hoverEnd,
    'd1-calendarItem--outside': props.outside,
    'd1-calendarItem--hidden': props.hidden,
    'd1-calendarItem--edgeStart': props.edgeStart,
    'd1-calendarItem--edgeEnd': props.edgeEnd,
    'd1-calendarItem--focused': props.focused,
    'd1-calendarItem--disabled': props.disabled,
    'd1-calendarItem--readonly': props.readonly,
    [`d1-calendarItem--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarItemDesign(
  'd1.calendarItem',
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
defineSlots<CalendarItemSlots>()
defineExpose(design.expose())
</script>
