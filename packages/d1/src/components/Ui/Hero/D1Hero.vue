<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  HeroDesign,
  type HeroEmits,
  type HeroSlots
} from '@dxtmisha/constructor/Hero'

import { D1Actions } from '../Actions'
import { D1Image } from '../Image'

import { defaults, type HeroProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Hero',
  inheritAttrs: false
})

const emits = defineEmits<HeroEmits>()
const props = withDefaults(defineProps<HeroProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-hero': true,
    [`d1-hero--mediaPosition--${props.mediaPosition}`]: inArray(propsValues.mediaPosition, props.mediaPosition),
    [`d1-hero--align--${props.align}`]: inArray(propsValues.align, props.align)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new HeroDesign(
  'd1.hero',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      actions: D1Actions,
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
defineSlots<HeroSlots>()
defineExpose(design.expose())
</script>
