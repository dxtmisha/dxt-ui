import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlScaleEmits, MapControlScaleSlots } from '@dxtmisha/constructor/MapControlScale'

import item from './D1MapControlScale.vue'

import type { MapControlScaleProps } from './props'
export type { MapControlScaleProps } from './props'

export const D1MapControlScale: DefineSetupFnComponent<
  MapControlScaleProps,
  ShortEmitsToObject<MapControlScaleEmits>,
  SlotsType<MapControlScaleSlots>
> = item
