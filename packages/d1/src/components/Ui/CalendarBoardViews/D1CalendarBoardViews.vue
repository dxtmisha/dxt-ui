<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  CalendarBoardViewsDesign,
  type CalendarBoardViewsEmits,
  type CalendarBoardViewsSlots
} from '@dxtmisha/constructor/CalendarBoardViews'

import { D1SegmentControl } from '../SegmentControl'

import { defaults, type CalendarBoardViewsProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1CalendarBoardViews',
  inheritAttrs: false
})

const emits = defineEmits<CalendarBoardViewsEmits>()
const props = withDefaults(defineProps<CalendarBoardViewsProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-calendarBoardViews': true,
    'd1-calendarBoardViews--disabled': props.disabled,
    'd1-calendarBoardViews--readonly': props.readonly,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new CalendarBoardViewsDesign(
  'd1.calendarBoardViews',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      segmentControl: D1SegmentControl
    },
    compMod: {
      segmentControl: {
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<CalendarBoardViewsSlots>()
defineExpose(design.expose())
</script>
