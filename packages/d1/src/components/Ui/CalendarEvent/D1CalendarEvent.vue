<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarEventDesign,
  type CalendarEventEmits,
  type CalendarEventSlots
} from '@dxtmisha/constructor/CalendarEvent'

import { D1Icon } from '../Icon'
import { D1Ripple } from '../Ripple'

import { defaults, type CalendarEventProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarEvent',
  inheritAttrs: false
})

const emits = defineEmits<CalendarEventEmits>()
const props = withDefaults(defineProps<CalendarEventProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarEvent': true,
    'd1-calendarEvent--allDay': props.allDay,
    'd1-calendarEvent--card': props.card,
    'd1-calendarEvent--continuedStart': props.continuedStart,
    'd1-calendarEvent--continuedEnd': props.continuedEnd,
    'd1-calendarEvent--compact': props.compact,
    'd1-calendarEvent--selected': props.selected,
    'd1-calendarEvent--disabled': props.disabled,
    'd1-calendarEvent--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarEventDesign(
  'd1.calendarEvent',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon,
      ripple: D1Ripple
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarEventSlots>()
defineExpose(design.expose())
</script>
