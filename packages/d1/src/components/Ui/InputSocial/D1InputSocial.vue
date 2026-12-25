<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputSocialDesign,
  type InputSocialEmits,
  type InputSocialSlots
} from '@dxtmisha/constructor/InputSocial'

import { D1Mask } from '../Mask'
import { D1Field } from '../Field'

import { defaults, type InputSocialProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputSocial',
  inheritAttrs: false
})

const emits = defineEmits<InputSocialEmits>()
const props = withDefaults(defineProps<InputSocialProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputSocial': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputSocialDesign(
  'd1.inputSocial',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      mask: D1Mask,
      field: D1Field
    },
    compMod: {
      field: {
        iconAttrs: {
          rounded: 'auto'
        }
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputSocialSlots>()
defineExpose(design.expose())
</script>
