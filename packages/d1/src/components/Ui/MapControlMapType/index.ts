import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlMapTypeEmits, MapControlMapTypeSlots } from '@dxtmisha/constructor/MapControlMapType'

import item from './D1MapControlMapType.vue'

import type { MapControlMapTypeProps } from './props'
export type { MapControlMapTypeProps } from './props'

export const D1MapControlMapType: DefineSetupFnComponent<
  MapControlMapTypeProps,
  ShortEmitsToObject<MapControlMapTypeEmits>,
  SlotsType<MapControlMapTypeSlots>
> = item
