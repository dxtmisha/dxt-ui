import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { PageMainEmits, PageMainSlots } from '@dxtmisha/constructor/PageMain'

import item from './D1PageMain.vue'

import type { PageMainProps } from './props'
export type { PageMainProps } from './props'

export const D1PageMain: DefineSetupFnComponent<
  PageMainProps,
  ShortEmitsToObject<PageMainEmits>,
  SlotsType<PageMainSlots>
> = item
