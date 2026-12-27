<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TimePickerDesign,
  type TimePickerEmits,
  type TimePickerSlots
} from '@dxtmisha/constructor/TimePicker'

import { D1Actions } from '../Actions'
import { D1Bars } from '../Bars'
import { D1Button } from '../Button'
import { D1ClockDial } from '../ClockDial'
import { D1ClockInput } from '../ClockInput'
import { D1ClockPeriod } from '../ClockPeriod'

import { defaults, type TimePickerProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1TimePicker',
  inheritAttrs: false
})

const emits = defineEmits<TimePickerEmits>()
const props = withDefaults(defineProps<TimePickerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-timePicker': true,
    'd1-timePicker--disabled': props.disabled,
    'd1-timePicker--readonly': props.readonly,
    [`d1-timePicker--orientation--${props.orientation}`]: inArray(propsValues.orientation, props.orientation),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new TimePickerDesign(
  'd1.timePicker',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      bars: D1Bars,
      button: D1Button,
      clockDial: D1ClockDial,
      clockInput: D1ClockInput,
      clockPeriod: D1ClockPeriod
    },
    compMod: {
      modeToggle: {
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
defineSlots<TimePickerSlots>()
defineExpose(design.expose())
</script>
