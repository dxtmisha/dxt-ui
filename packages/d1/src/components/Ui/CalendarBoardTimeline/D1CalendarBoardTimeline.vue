<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardTimelineDesign,
  type CalendarBoardTimelineEmits,
  type CalendarBoardTimelineSlots
} from '@dxtmisha/constructor/CalendarBoardTimeline'

import { D1CalendarEvent } from '../CalendarEvent'
import { D1Scrollbar } from '../Scrollbar'

import { defaults, type CalendarBoardTimelineProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardTimeline',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardTimelineEmits>()
const props = withDefaults(defineProps<CalendarBoardTimelineProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardTimeline': true,
    'd1-calendarBoardTimeline--bordered': props.bordered,
    'd1-calendarBoardTimeline--disabled': props.disabled,
    'd1-calendarBoardTimeline--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardTimelineDesign(
  'd1.calendarBoardTimeline',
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
defineSlots<CalendarBoardTimelineSlots>()
defineExpose(design.expose())
</script>
