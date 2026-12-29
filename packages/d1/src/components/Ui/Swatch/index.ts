import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SwatchEmits, SwatchSlots } from '@dxtmisha/constructor/Swatch'

import item from './D1Swatch.vue'

import type { SwatchProps } from './props'
export type { SwatchProps } from './props'

export const D1Swatch: DefineSetupFnComponent<
  SwatchProps,
  ShortEmitsToObject<SwatchEmits>,
  SlotsType<SwatchSlots>
> = item
