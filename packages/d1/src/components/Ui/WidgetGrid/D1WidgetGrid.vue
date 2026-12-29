<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  WidgetGridDesign,
  type WidgetGridEmits,
  type WidgetGridSlots
} from '@dxtmisha/constructor/WidgetGrid'

import { D1Widget } from '../Widget'

import { defaults, type WidgetGridProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1WidgetGrid',
  inheritAttrs: false
})

const emits = defineEmits<WidgetGridEmits>()
const props = withDefaults(defineProps<WidgetGridProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-widgetGrid': true,
    'd1-widgetGrid--editable': props.editable,
    [`d1-widgetGrid--mode--${props.mode}`]: inArray(propsValues.mode, props.mode)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new WidgetGridDesign(
  'd1.widgetGrid',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      widget: D1Widget
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<WidgetGridSlots>()
defineExpose(design.expose())
</script>
