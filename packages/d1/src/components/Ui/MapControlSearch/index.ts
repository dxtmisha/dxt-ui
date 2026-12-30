import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MapControlSearchEmits, MapControlSearchSlots } from '@dxtmisha/constructor/MapControlSearch'

import item from './D1MapControlSearch.vue'

import type { MapControlSearchProps } from './props'
export type { MapControlSearchProps } from './props'

export const D1MapControlSearch: DefineSetupFnComponent<
  MapControlSearchProps,
  ShortEmitsToObject<MapControlSearchEmits>,
  SlotsType<MapControlSearchSlots>
> = item
