<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  ShareDesign,
  type ShareEmits,
  type ShareSlots
} from '@dxtmisha/constructor/Share'

import { D1Button } from '../Button'

import { defaults, type ShareProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Share',
  inheritAttrs: false
})

const emits = defineEmits<ShareEmits>()
const props = withDefaults(defineProps<ShareProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-share': true,
    'd1-share--vertical': props.vertical
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({ text: true, roundedFull: true, size: 'sm', palette: 'neutral' }))

const design = new ShareDesign(
  'd1.share',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button
    },
    compMod: {
      button: buttonMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<ShareSlots>()
defineExpose(design.expose())
</script>
