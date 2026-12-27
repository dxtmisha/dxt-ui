<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardMonthDesign,
  type CalendarBoardMonthEmits,
  type CalendarBoardMonthSlots
} from '@dxtmisha/constructor/CalendarBoardMonth'

import { D1Button } from '../Button'
import { D1CalendarEvent } from '../CalendarEvent'
import { D1CalendarWeekdays } from '../CalendarWeekdays'
import { D1Window } from '../Window'

import { defaults, type CalendarBoardMonthProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardMonth',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardMonthEmits>()
const props = withDefaults(defineProps<CalendarBoardMonthProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardMonth': true,
    'd1-calendarBoardMonth--bordered': props.bordered,
    'd1-calendarBoardMonth--disabled': props.disabled,
    'd1-calendarBoardMonth--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardMonthDesign(
  'd1.calendarBoardMonth',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      calendarEvent: D1CalendarEvent,
      calendarWeekdays: D1CalendarWeekdays,
      window: D1Window
    },
    compMod: {
      moreButton: {
        text: true,
        inverse: true,
        size: 'xs'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarBoardMonthSlots>()
defineExpose(design.expose())
</script>
