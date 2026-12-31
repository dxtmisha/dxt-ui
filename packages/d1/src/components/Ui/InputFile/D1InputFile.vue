<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputFileDesign,
  type InputFileEmits,
  type InputFileSlots
} from '@dxtmisha/constructor/InputFile'

import { D1FieldLabel } from '../FieldLabel'
import { D1FieldMessage } from '../FieldMessage'
import { D1InputFileDropzone } from '../InputFileDropzone'
import { D1InputFileItem } from '../InputFileItem'

import { defaults, type InputFileProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputFile',
  inheritAttrs: false
})

const emits = defineEmits<InputFileEmits>()
const props = withDefaults(defineProps<InputFileProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputFile': true,
    'd1-inputFile--disabled': props.disabled,
    'd1-inputFile--readonly': props.readonly,
    [`d1-inputFile--appearance--${props.appearance}`]: inArray(propsValues.appearance, props.appearance)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputFileDesign(
  'd1.inputFile',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      fieldLabel: D1FieldLabel,
      fieldMessage: D1FieldMessage,
      inputFileDropzone: D1InputFileDropzone,
      inputFileItem: D1InputFileItem
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputFileSlots>()
defineExpose(design.expose())
</script>
