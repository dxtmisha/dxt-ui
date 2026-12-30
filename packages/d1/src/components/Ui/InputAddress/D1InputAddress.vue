<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputAddressDesign,
  type InputAddressEmits,
  type InputAddressSlots
} from '@dxtmisha/constructor/InputAddress'

import { D1Button } from '../Button'
import { D1Field } from '../Field'
import { D1Menu } from '../Menu'

import { defaults, type InputAddressProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputAddress',
  inheritAttrs: false
})

const emits = defineEmits<InputAddressEmits>()
const props = withDefaults(defineProps<InputAddressProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputAddress': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputAddressDesign(
  'd1.inputAddress',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      field: D1Field,
      menu: D1Menu
    },
    compMod: {
      geolocation: {
        text: true,
        roundedFull: true,
        size: 'xs' as const,
        hasLabelMinWidth: false
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputAddressSlots>()
defineExpose(design.expose())
</script>
