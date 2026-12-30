import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlsEmits, MapControlsSlots } from '@dxtmisha/constructor/MapControls'

import item from './D1MapControls.vue'

import type { MapControlsProps } from './props'
export type { MapControlsProps } from './props'

export const D1MapControls: DefineSetupFnComponent<
  MapControlsProps,
  ShortEmitsToObject<MapControlsEmits>,
  SlotsType<MapControlsSlots>
> = item
