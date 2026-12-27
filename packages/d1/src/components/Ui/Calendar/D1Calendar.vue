<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarDesign,
  type CalendarEmits,
  type CalendarSlots
} from '@dxtmisha/constructor/Calendar'

import { D1CalendarItem } from '../CalendarItem'
import { D1CalendarWeekdays } from '../CalendarWeekdays'

import { defaults, type CalendarProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Calendar',
  inheritAttrs: false
})

const emits = defineEmits<CalendarEmits>()
const props = withDefaults(defineProps<CalendarProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendar': true,
    'd1-calendar--disabled': props.disabled,
    'd1-calendar--readonly': props.readonly,
    'd1-calendar--range': props.range,
    'd1-calendar--showOutsideDays': props.showOutsideDays,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarDesign(
  'd1.calendar',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      calendarItem: D1CalendarItem,
      calendarWeekdays: D1CalendarWeekdays
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarSlots>()
defineExpose(design.expose())
</script>
