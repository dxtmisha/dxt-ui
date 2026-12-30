import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlZoomEmits, MapControlZoomSlots } from '@dxtmisha/constructor/MapControlZoom'

import item from './D1MapControlZoom.vue'

import type { MapControlZoomProps } from './props'
export type { MapControlZoomProps } from './props'

export const D1MapControlZoom: DefineSetupFnComponent<
  MapControlZoomProps,
  ShortEmitsToObject<MapControlZoomEmits>,
  SlotsType<MapControlZoomSlots>
> = item
