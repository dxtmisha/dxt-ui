import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { NotificationItemEmits, NotificationItemSlots } from '@dxtmisha/constructor/NotificationItem'

import item from './D1NotificationItem.vue'

import type { NotificationItemProps } from './props'
export type { NotificationItemProps } from './props'

export const D1NotificationItem: DefineSetupFnComponent<
  NotificationItemProps,
  ShortEmitsToObject<NotificationItemEmits>,
  SlotsType<NotificationItemSlots>
> = item
