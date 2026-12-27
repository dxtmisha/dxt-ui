<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputTimeDesign,
  type InputTimeEmits,
  type InputTimeSlots
} from '@dxtmisha/constructor/InputTime'

import { D1Field } from '../Field'
import { D1TimePicker } from '../TimePicker'
import { D1Window } from '../Window'

import { defaults, type InputTimeProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputTime',
  inheritAttrs: false
})

const emits = defineEmits<InputTimeEmits>()
const props = withDefaults(defineProps<InputTimeProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputTime': true,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputTimeDesign(
  'd1.inputTime',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      field: D1Field,
      timePicker: D1TimePicker,
      window: D1Window
    },
    compMod: {
      window: {
        width: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputTimeSlots>()
defineExpose(design.expose())
</script>
