<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  NotificationItemDesign,
  type NotificationItemEmits,
  type NotificationItemSlots
} from '@dxtmisha/constructor/NotificationItem'

import { D1Avatar } from '../Avatar'
import { D1Button } from '../Button'
import { D1Icon } from '../Icon'

import { defaults, type NotificationItemProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1NotificationItem',
  inheritAttrs: false
})

const emits = defineEmits<NotificationItemEmits>()
const props = withDefaults(defineProps<NotificationItemProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-notificationItem': true,
    'd1-notificationItem--disabled': props.disabled,
    'd1-notificationItem--unread': props.unread,
    [`d1-palette d1-palette--${props.palette}`]: inArray(propsValues.palette, props.palette)
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new NotificationItemDesign(
  'd1.notificationItem',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      avatar: D1Avatar,
      button: D1Button,
      icon: D1Icon
    },
    compMod: {
      avatar: {
        size: 'sm'
      },
      notificationRemove: {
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
defineSlots<NotificationItemSlots>()
defineExpose(design.expose())
</script>
