<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  DescriptionsDesign,
  type DescriptionsEmits,
  type DescriptionsSlots
} from '@dxtmisha/constructor/Descriptions'

import { D1Icon } from '../Icon'

import { defaults, type DescriptionsProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Descriptions',
  inheritAttrs: false
})

const emits = defineEmits<DescriptionsEmits>()
const props = withDefaults(defineProps<DescriptionsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-descriptions': true,
    [`d1-descriptions--layout--${props.layout}`]: inArray(propsValues.layout, props.layout),
    'd1-descriptions--bordered': props.bordered,
    'd1-descriptions--dotted': props.dotted,
    'd1-descriptions--striped': props.striped,
    'd1-descriptions--compact': props.compact,
    [`d1-descriptions--size--${props.size}`]: inArray(propsValues.size, props.size),
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new DescriptionsDesign(
  'd1.descriptions',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      icon: D1Icon
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<DescriptionsSlots>()
defineExpose(design.expose())
</script>
