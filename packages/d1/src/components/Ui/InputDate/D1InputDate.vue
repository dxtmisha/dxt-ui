<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputDateDesign,
  type InputDateEmits,
  type InputDateSlots
} from '@dxtmisha/constructor/InputDate'

import { D1DatePicker } from '../DatePicker'
import { D1Field } from '../Field'
import { D1Window } from '../Window'

import { defaults, type InputDateProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputDate',
  inheritAttrs: false
})

const emits = defineEmits<InputDateEmits>()
const props = withDefaults(defineProps<InputDateProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputDate': true,
    'd1-inputDate--range': props.range,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputDateDesign(
  'd1.inputDate',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      datePicker: D1DatePicker,
      field: D1Field,
      window: D1Window
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputDateSlots>()
defineExpose(design.expose())
</script>
