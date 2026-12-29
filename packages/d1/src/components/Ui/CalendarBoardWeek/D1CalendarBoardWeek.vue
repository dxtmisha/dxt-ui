<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardWeekDesign,
  type CalendarBoardWeekEmits,
  type CalendarBoardWeekSlots
} from '@dxtmisha/constructor/CalendarBoardWeek'

import { D1CalendarEvent } from '../CalendarEvent'
import { D1Scrollbar } from '../Scrollbar'

import { defaults, type CalendarBoardWeekProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardWeek',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardWeekEmits>()
const props = withDefaults(defineProps<CalendarBoardWeekProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardWeek': true,
    'd1-calendarBoardWeek--bordered': props.bordered,
    'd1-calendarBoardWeek--disabled': props.disabled,
    'd1-calendarBoardWeek--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardWeekDesign(
  'd1.calendarBoardWeek',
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
defineSlots<CalendarBoardWeekSlots>()
defineExpose(design.expose())
</script>
