import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapMarkerEmits, MapMarkerSlots } from '@dxtmisha/constructor/MapMarker'

import item from './D1MapMarker.vue'

import type { MapMarkerProps } from './props'
export type { MapMarkerProps } from './props'

export const D1MapMarker: DefineSetupFnComponent<
  MapMarkerProps,
  ShortEmitsToObject<MapMarkerEmits>,
  SlotsType<MapMarkerSlots>
> = item
