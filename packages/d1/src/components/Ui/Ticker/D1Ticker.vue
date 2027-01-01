<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  TickerDesign,
  type TickerEmits,
  type TickerSlots
} from '@dxtmisha/constructor/Ticker'

import { D1Button } from '../Button'

import { defaults, type TickerProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Ticker',
  inheritAttrs: false
})

const emits = defineEmits<TickerEmits>()
const props = withDefaults(defineProps<TickerProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-ticker': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({ text: true, roundedFull: true, size: 'xs', palette: 'neutral' }))

const design = new TickerDesign(
  'd1.ticker',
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
defineSlots<TickerSlots>()
defineExpose(design.expose())
</script>
