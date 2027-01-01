import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { NotificationListEmits, NotificationListSlots } from '@dxtmisha/constructor/NotificationList'

import item from './D1NotificationList.vue'

import type { NotificationListProps } from './props'
export type { NotificationListProps } from './props'

export const D1NotificationList: DefineSetupFnComponent<
  NotificationListProps,
  ShortEmitsToObject<NotificationListEmits>,
  SlotsType<NotificationListSlots>
> = item
