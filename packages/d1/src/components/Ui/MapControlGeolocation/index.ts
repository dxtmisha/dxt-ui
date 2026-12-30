import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlGeolocationEmits, MapControlGeolocationSlots } from '@dxtmisha/constructor/MapControlGeolocation'

import item from './D1MapControlGeolocation.vue'

import type { MapControlGeolocationProps } from './props'
export type { MapControlGeolocationProps } from './props'

export const D1MapControlGeolocation: DefineSetupFnComponent<
  MapControlGeolocationProps,
  ShortEmitsToObject<MapControlGeolocationEmits>,
  SlotsType<MapControlGeolocationSlots>
> = item
