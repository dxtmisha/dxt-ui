import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapEmits, MapSlots } from '@dxtmisha/constructor/Map'

import item from './D1Map.vue'

import type { MapProps } from './props'
export type { MapProps } from './props'

export const D1Map: DefineSetupFnComponent<
  MapProps,
  ShortEmitsToObject<MapEmits>,
  SlotsType<MapSlots>
> = item
