import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { DescriptionsEmits, DescriptionsSlots } from '@dxtmisha/constructor/Descriptions'

import item from './D1Descriptions.vue'

import type { DescriptionsProps } from './props'
export type { DescriptionsProps } from './props'

export const D1Descriptions: DefineSetupFnComponent<
  DescriptionsProps,
  ShortEmitsToObject<DescriptionsEmits>,
  SlotsType<DescriptionsSlots>
> = item
