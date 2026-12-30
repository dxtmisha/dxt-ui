<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputPlaceDesign,
  type InputPlaceEmits,
  type InputPlaceSlots
} from '@dxtmisha/constructor/InputPlace'

import { D1Field } from '../Field'
import { D1Menu } from '../Menu'

import { defaults, type InputPlaceProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputPlace',
  inheritAttrs: false
})

const emits = defineEmits<InputPlaceEmits>()
const props = withDefaults(defineProps<InputPlaceProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputPlace': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputPlaceDesign(
  'd1.inputPlace',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      field: D1Field,
      menu: D1Menu
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputPlaceSlots>()
defineExpose(design.expose())
</script>
