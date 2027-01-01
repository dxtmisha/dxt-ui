<script setup lang="ts">
import { computed } from 'vue'
import {
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  NotificationListDesign,
  type NotificationListEmits,
  type NotificationListSlots
} from '@dxtmisha/constructor/NotificationList'

import { D1Button } from '../Button'
import { D1NotificationItem } from '../NotificationItem'

import { defaults, type NotificationListProps } from './props'
import './styleToken.scss'

defineOptions({
  name: 'D1NotificationList',
  inheritAttrs: false
})

const emits = defineEmits<NotificationListEmits>()
const props = withDefaults(defineProps<NotificationListProps>(), defaults)

const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'd1-notificationList': true
    // :classes-values [!] System label / Системная метка
  }
}))
const stylesToken = computed<ConstrStyles>(() => ({
  // :styles-values [!] System label / Системная метка
  // :styles-values [!] System label / Системная метка
}))

const design = new NotificationListDesign(
  'd1.notificationList',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      button: D1Button,
      notificationItem: D1NotificationItem
    },
    compMod: {
      notificationReadAll: {
        text: true,
        roundedFull: true,
        size: 'sm'
      }
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<NotificationListSlots>()
defineExpose(design.expose())
</script>
