<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarSelectDesign,
  type CalendarSelectEmits,
  type CalendarSelectSlots
} from '@dxtmisha/constructor/CalendarSelect'

import { D1Button } from '../Button'
import { D1Calendar } from '../Calendar'
import { D1MotionAxis } from '../MotionAxis'
import { D1Scrollbar } from '../Scrollbar'

import { defaults, type CalendarSelectProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarSelect',
  inheritAttrs: false
})

const emits = defineEmits<CalendarSelectEmits>()
const props = withDefaults(defineProps<CalendarSelectProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarSelect': true,
    'd1-calendarSelect--disabled': props.disabled,
    'd1-calendarSelect--readonly': props.readonly,
    'd1-calendarSelect--range': props.range,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarSelectDesign(
  'd1.calendarSelect',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      calendar: D1Calendar,
      motionAxis: D1MotionAxis,
      scrollbar: D1Scrollbar
    },
    compMod: {
      title: {
        text: true,
        inverse: true,
        textAlign: 'between',
        size: 'sm'
      },
      navigation: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      },
      today: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      },
      period: {
        text: true,
        inverse: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarSelectSlots>()
defineExpose(design.expose())
</script>
