<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ResultDesign,
  type ResultEmits,
  type ResultSlots
} from '@dxtmisha/constructor/Result'

import { D1Actions } from '../Actions'
import { D1Icon } from '../Icon'
import { D1Image } from '../Image'

import { defaults, type ResultProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Result',
  inheritAttrs: false
})

const emits = defineEmits<ResultEmits>()
const props = withDefaults(defineProps<ResultProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-result': true,
    [`d1-result--status--${props.status}`]: inArray(propsValues.status, props.status),
    'd1-result--compact': props.compact,
    'd1-result--bordered': props.bordered,
    [`d1-result--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new ResultDesign(
  'd1.result',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
      icon: D1Icon,
      image: D1Image
    },
    compMod: {
      actions: {
        paddingByIndent: false
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ResultSlots>()
defineExpose(design.expose())
</script>
