<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  VideoDesign,
  type VideoEmits,
  type VideoSlots
} from '@dxtmisha/constructor/Video'

import { D1Button } from '../Button'
import { D1Icon } from '../Icon'
import { D1Image } from '../Image'
import { D1Menu } from '../Menu'
import { D1Progress } from '../Progress'
import { D1Slider } from '../Slider'

import { defaults, type VideoProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1Video',
  inheritAttrs: false
})

const emits = defineEmits<VideoEmits>()
const props = withDefaults(defineProps<VideoProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-video': true,
    [`d1-video--aspectRatio--${props.aspectRatio}`]: inArray(propsValues.aspectRatio, props.aspectRatio),
    [`d1-video--fit--${props.fit}`]: inArray(propsValues.fit, props.fit),
    'd1-video--disabled': props.disabled,
    'd1-video--readonly': props.readonly,
    [`d1-video--rounded--${props.rounded}`]: inArray(propsValues.rounded, props.rounded),
    'd1-video--bordered': props.bordered,
    'd1-video--elevated': props.elevated,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  },
  // The viewer stage is always dark: video lies on black in both themes (matches D1Gallery)
  stage: {
    'd1-video__stage': true,
    'd1-dark': true
  },
  // Forward palette inside the dark stage so palette tokens resolve to dark-mode shades
  controls: {
    'd1-video__controls': true,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const buttonMod = computed(() => ({
  roundedFull: true,
  secondary: true,
  blur: true,
  size: 'xs' as const,
  hasLabelMinWidth: false
}))

const playOverlayButtonMod = computed(() => ({
  roundedFull: true,
  secondary: true,
  blur: true,
  size: 'lg' as const,
  hasLabelMinWidth: false
}))

const retryButtonMod = computed(() => ({
  roundedFull: true,
  secondary: true,
  blur: true,
  size: 'sm' as const,
  hasLabelMinWidth: false
}))

const volumeSliderMod = computed(() => ({
  size: 'xs' as const,
  showThumbLabel: false
}))

const design = new VideoDesign(
  'd1.video',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      icon: D1Icon,
      image: D1Image,
      menu: D1Menu,
      progress: D1Progress,
      slider: D1Slider
    },
    compMod: {
      play: buttonMod,
      stop: buttonMod,
      mute: buttonMod,
      rate: buttonMod,
      loop: buttonMod,
      pip: buttonMod,
      more: buttonMod,
      fullscreen: buttonMod,
      playOverlayButton: playOverlayButtonMod,
      retryButton: retryButtonMod,
      volumeSlider: volumeSliderMod
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<VideoSlots>()
defineExpose(design.expose())
</script>
