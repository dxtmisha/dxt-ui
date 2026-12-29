<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  InputLanguageDesign,
  type InputLanguageEmits,
  type InputLanguageSlots
} from '@dxtmisha/constructor/InputLanguage'

import { D1Menu } from '../Menu'
import { D1Field } from '../Field'
import { D1SelectValue } from '../SelectValue'

import { defaults, type InputLanguageProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1InputLanguage',
  inheritAttrs: false
})

const emits = defineEmits<InputLanguageEmits>()
const props = withDefaults(defineProps<InputLanguageProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-inputLanguage': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new InputLanguageDesign(
  'd1.inputLanguage',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      menu: D1Menu,
      field: D1Field,
      selectValue: D1SelectValue
    },
    compMod: {
      menu: {
        itemAttrs: {
          iconAttrs: {
            rect: true,
            size: 'xl'
          }
        }
      },
      field: computed(() => (
        props.iconShow !== false && !props.multiple
          ? {
              iconAttrs: {
                rect: true,
                rounded: 'sm'
              }
            }
          : {}
      )),
      selectValue: {
        iconAttrs: {
          rect: true,
          rounded: 'sm',
          size: 'xs'
        },
        iconCancel: {
          icon: 'close_small',
          rect: false,
          rounded: 'full',
          size: 'auto'
        }
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<InputLanguageSlots>()
defineExpose(design.expose())
</script>
