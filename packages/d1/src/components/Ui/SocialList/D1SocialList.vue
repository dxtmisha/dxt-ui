<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SocialListDesign,
  type SocialListEmits,
  type SocialListSlots
} from '@dxtmisha/constructor/SocialList'

import { D1SocialItem } from '../SocialItem'

import { defaults, type SocialListProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1SocialList',
  inheritAttrs: false
})

const emits = defineEmits<SocialListEmits>()
const props = withDefaults(defineProps<SocialListProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-socialList': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SocialListDesign(
  'd1.socialList',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      socialItem: D1SocialItem
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SocialListSlots>()
defineExpose(design.expose())
</script>
