<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  FeatureCardDesign,
  type FeatureCardEmits,
  type FeatureCardSlots
} from '@dxtmisha/constructor/FeatureCard'

import { D1Actions } from '../Actions'
import { D1Icon } from '../Icon'
import { D1Image } from '../Image'

import { defaults, type FeatureCardProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1FeatureCard',
  inheritAttrs: false
})

const emits = defineEmits<FeatureCardEmits>()
const props = withDefaults(defineProps<FeatureCardProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-featureCard': true,
    'd1-featureCard--horizontal': props.horizontal,
    [`d1-featureCard--align--${props.align}`]: inArray(propsValues.align, props.align)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

// Actions inside a card do not need the page indents
const actionsMod = computed(() => ({
  paddingByIndent: false,
  align: props.align === 'center' ? 'center' as const : 'left' as const
}))

const design = new FeatureCardDesign(
  'd1.featureCard',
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
      actions: actionsMod,
      icon: {
        size: '4xl'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<FeatureCardSlots>()
defineExpose(design.expose())
</script>
