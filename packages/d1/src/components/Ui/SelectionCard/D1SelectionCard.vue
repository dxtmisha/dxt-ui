<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SelectionCardDesign,
  type SelectionCardEmits,
  type SelectionCardSlots
} from '@dxtmisha/constructor/SelectionCard'

import { D1Badge } from '../Badge'
import { D1Icon } from '../Icon'
import { D1Image } from '../Image'

import { defaults, type SelectionCardProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1SelectionCard',
  inheritAttrs: false
})

const emits = defineEmits<SelectionCardEmits>()
const props = withDefaults(defineProps<SelectionCardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-selectionCard': true,
    [`d1-selectionCard--indicatorPosition--${props.indicatorPosition}`]: inArray(propsValues.indicatorPosition, props.indicatorPosition),
    'd1-selectionCard--horizontal': props.horizontal,
    'd1-selectionCard--compact': props.compact,
    'd1-selectionCard--block': props.block,
    'd1-selectionCard--disabled': props.disabled,
    'd1-selectionCard--readonly': props.readonly,
    'd1-selectionCard--invalid': props.invalid,
    [`d1-selectionCard--size--${props.size}`]: inArray(propsValues.size, props.size),
    'd1-selectionCard--roundedFull': props.roundedFull,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SelectionCardDesign(
  'd1.selectionCard',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon,
      image: D1Image,
      badge: D1Badge
    },
    compMod: {
      badge: {
        overlap: 'static',
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SelectionCardSlots>()
defineExpose(design.expose())
</script>
