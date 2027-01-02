import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { PlateEmits, PlateSlots } from '@dxtmisha/constructor/Plate'

import item from './D1Plate.vue'

import type { PlateProps } from './props'
export type { PlateProps } from './props'

export const D1Plate: DefineSetupFnComponent<
  PlateProps,
  ShortEmitsToObject<PlateEmits>,
  SlotsType<PlateSlots>
> = item
