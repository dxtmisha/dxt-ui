<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarMultipleDesign,
  type CalendarMultipleEmits,
  type CalendarMultipleSlots
} from '@dxtmisha/constructor/CalendarMultiple'

import { D1Button } from '../Button'
import { D1Calendar } from '../Calendar'
import { D1CalendarWeekdays } from '../CalendarWeekdays'
import { D1MotionAxis } from '../MotionAxis'
import { D1MotionScroll } from '../MotionScroll'

import { defaults, type CalendarMultipleProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarMultiple',
  inheritAttrs: false
})

const emits = defineEmits<CalendarMultipleEmits>()
const props = withDefaults(defineProps<CalendarMultipleProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarMultiple': true,
    'd1-calendarMultiple--disabled': props.disabled,
    'd1-calendarMultiple--readonly': props.readonly,
    'd1-calendarMultiple--range': props.range,
    [`d1-calendarMultiple--adaptive--${props.adaptive}`]: inArray(propsValues.adaptive, props.adaptive),
    [`d1-calendarMultiple--container--${props.container}`]: inArray(propsValues.container, props.container),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarMultipleDesign(
  'd1.calendarMultiple',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      calendar: D1Calendar,
      calendarWeekdays: D1CalendarWeekdays,
      motionAxis: D1MotionAxis,
      motionScroll: D1MotionScroll
    },
    compMod: {
      navigation: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarMultipleSlots>()
defineExpose(design.expose())
</script>
