import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapOverlayEmits, MapOverlaySlots } from '@dxtmisha/constructor/MapOverlay'

import item from './D1MapOverlay.vue'

import type { MapOverlayProps } from './props'
export type { MapOverlayProps } from './props'

export const D1MapOverlay: DefineSetupFnComponent<
  MapOverlayProps,
  ShortEmitsToObject<MapOverlayEmits>,
  SlotsType<MapOverlaySlots>
> = item
