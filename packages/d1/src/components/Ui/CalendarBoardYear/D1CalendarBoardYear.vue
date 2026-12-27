<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardYearDesign,
  type CalendarBoardYearEmits,
  type CalendarBoardYearSlots
} from '@dxtmisha/constructor/CalendarBoardYear'

import { D1Calendar } from '../Calendar'

import { defaults, type CalendarBoardYearProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardYear',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardYearEmits>()
const props = withDefaults(defineProps<CalendarBoardYearProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardYear': true,
    'd1-calendarBoardYear--disabled': props.disabled,
    'd1-calendarBoardYear--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardYearDesign(
  'd1.calendarBoardYear',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      calendar: D1Calendar
    },
    compMod: {
      calendar: {
        itemAttrs: {
          size: 'sm'
        }
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarBoardYearSlots>()
defineExpose(design.expose())
</script>
