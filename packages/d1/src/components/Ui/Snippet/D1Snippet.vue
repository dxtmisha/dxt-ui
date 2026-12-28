<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  SnippetDesign,
  type SnippetEmits,
  type SnippetSlots
} from '@dxtmisha/constructor/Snippet'

import { D1Button } from '../Button'

import { defaults, type SnippetProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Snippet',
  inheritAttrs: false
})

const emits = defineEmits<SnippetEmits>()
const props = withDefaults(defineProps<SnippetProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-snippet': true,
    'd1-snippet--code': props.code
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new SnippetDesign(
  'd1.snippet',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button
    },
    compMod: {
      button: {
        text: true,
        roundedFull: true,
        size: 'xs',
        palette: 'neutral'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<SnippetSlots>()
defineExpose(design.expose())
</script>
