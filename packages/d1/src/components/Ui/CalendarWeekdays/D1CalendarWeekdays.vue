<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarWeekdaysDesign,
  type CalendarWeekdaysEmits,
  type CalendarWeekdaysSlots
} from '@dxtmisha/constructor/CalendarWeekdays'

import { defaults, type CalendarWeekdaysProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarWeekdays',
  inheritAttrs: false
})

const emits = defineEmits<CalendarWeekdaysEmits>()
const props = withDefaults(defineProps<CalendarWeekdaysProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarWeekdays': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarWeekdaysDesign(
  'd1.calendarWeekdays',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarWeekdaysSlots>()
defineExpose(design.expose())
</script>
