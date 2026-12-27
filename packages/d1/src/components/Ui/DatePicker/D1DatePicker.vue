<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  DatePickerDesign,
  type DatePickerEmits,
  type DatePickerSlots
} from '@dxtmisha/constructor/DatePicker'

import { D1Actions } from '../Actions'
import { D1Bars } from '../Bars'
import { D1Button } from '../Button'
import { D1CalendarMultiple } from '../CalendarMultiple'
import { D1CalendarSelect } from '../CalendarSelect'
import { D1Input } from '../Input'
import { D1MotionAxis } from '../MotionAxis'

import { defaults, type DatePickerProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1DatePicker',
  inheritAttrs: false
})

const emits = defineEmits<DatePickerEmits>()
const props = withDefaults(defineProps<DatePickerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-datePicker': true,
    'd1-datePicker--disabled': props.disabled,
    'd1-datePicker--readonly': props.readonly,
    'd1-datePicker--range': props.range,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new DatePickerDesign(
  'd1.datePicker',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      bars: D1Bars,
      button: D1Button,
      calendarMultiple: D1CalendarMultiple,
      calendarSelect: D1CalendarSelect,
      input: D1Input,
      motionAxis: D1MotionAxis
    },
    compMod: {
      modeToggle: {
        text: true,
        inverse: true,
        roundedFull: true,
        size: 'sm'
      },
      cancel: {
        text: true,
        size: 'sm'
      },
      confirm: {
        primary: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<DatePickerSlots>()
defineExpose(design.expose())
</script>
