<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles,
  inArray
} from '@dxtmisha/functional'
import {
  SocialItemDesign,
  type SocialItemEmits,
  type SocialItemSlots
} from '@dxtmisha/constructor/SocialItem'

import { D1Icon } from '../Icon'

import { defaults, type SocialItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1SocialItem',
  inheritAttrs: false
})

const emits = defineEmits<SocialItemEmits>()
const props = withDefaults(defineProps<SocialItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-socialItem': true,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SocialItemDesign(
  'd1.socialItem',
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
defineSlots<SocialItemSlots>()
defineExpose(design.expose())
</script>
