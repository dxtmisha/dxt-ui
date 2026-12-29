<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardDesign,
  type CalendarBoardEmits,
  type CalendarBoardSlots
} from '@dxtmisha/constructor/CalendarBoard'

import { D1Button } from '../Button'
import { D1CalendarBoardDay } from '../CalendarBoardDay'
import { D1CalendarBoardMonth } from '../CalendarBoardMonth'
import { D1CalendarBoardViews } from '../CalendarBoardViews'
import { D1CalendarBoardWeek } from '../CalendarBoardWeek'
import { D1CalendarBoardYear } from '../CalendarBoardYear'

import { defaults, type CalendarBoardProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoard',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardEmits>()
const props = withDefaults(defineProps<CalendarBoardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoard': true,
    'd1-calendarBoard--bordered': props.bordered,
    'd1-calendarBoard--disabled': props.disabled,
    'd1-calendarBoard--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardDesign(
  'd1.calendarBoard',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      calendarBoardDay: D1CalendarBoardDay,
      calendarBoardMonth: D1CalendarBoardMonth,
      calendarBoardViews: D1CalendarBoardViews,
      calendarBoardWeek: D1CalendarBoardWeek,
      calendarBoardYear: D1CalendarBoardYear
    },
    compMod: {
      navigationPrevious: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      },
      navigationToday: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      },
      navigationNext: {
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
defineSlots<CalendarBoardSlots>()
defineExpose(design.expose())
</script>
