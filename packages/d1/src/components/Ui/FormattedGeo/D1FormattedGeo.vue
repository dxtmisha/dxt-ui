<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FormattedGeoDesign,
  type FormattedGeoEmits,
  type FormattedGeoSlots
} from '@dxtmisha/constructor/FormattedGeo'

import { defaults, type FormattedGeoProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FormattedGeo',
  inheritAttrs: false
})

const emits = defineEmits<FormattedGeoEmits>()
const props = withDefaults(defineProps<FormattedGeoProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-formattedGeo': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new FormattedGeoDesign(
  'd1.formattedGeo',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken
  }
)

const render = design.render()

defineRender(render)
defineSlots<FormattedGeoSlots>()
defineExpose(design.expose())
</script>
