import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedGeoEmits, FormattedGeoSlots } from '@dxtmisha/constructor/FormattedGeo'

import item from './D1FormattedGeo.vue'

import type { FormattedGeoProps } from './props'
export type { FormattedGeoProps } from './props'

export const D1FormattedGeo: DefineSetupFnComponent<
  FormattedGeoProps,
  ShortEmitsToObject<FormattedGeoEmits>,
  SlotsType<FormattedGeoSlots>
> = item
