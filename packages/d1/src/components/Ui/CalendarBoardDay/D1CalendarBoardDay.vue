<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardDayDesign,
  type CalendarBoardDayEmits,
  type CalendarBoardDaySlots
} from '@dxtmisha/constructor/CalendarBoardDay'

import { D1CalendarEvent } from '../CalendarEvent'
import { D1Scrollbar } from '../Scrollbar'

import { defaults, type CalendarBoardDayProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardDay',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardDayEmits>()
const props = withDefaults(defineProps<CalendarBoardDayProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardDay': true,
    'd1-calendarBoardDay--bordered': props.bordered,
    'd1-calendarBoardDay--disabled': props.disabled,
    'd1-calendarBoardDay--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardDayDesign(
  'd1.calendarBoardDay',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      calendarEvent: D1CalendarEvent,
      scrollbar: D1Scrollbar
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarBoardDaySlots>()
defineExpose(design.expose())
</script>
