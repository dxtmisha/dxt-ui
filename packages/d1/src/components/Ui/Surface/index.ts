import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SurfaceEmits, SurfaceSlots } from '@dxtmisha/constructor/Surface'

import item from './D1Surface.vue'

import type { SurfaceProps } from './props'
export type { SurfaceProps } from './props'

export const D1Surface: DefineSetupFnComponent<
  SurfaceProps,
  ShortEmitsToObject<SurfaceEmits>,
  SlotsType<SurfaceSlots>
> = item
