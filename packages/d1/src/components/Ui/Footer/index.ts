import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FooterEmits, FooterSlots } from '@dxtmisha/constructor/Footer'

import item from './D1Footer.vue'

import type { FooterProps } from './props'
export type { FooterProps } from './props'

export const D1Footer: DefineSetupFnComponent<
  FooterProps,
  ShortEmitsToObject<FooterEmits>,
  SlotsType<FooterSlots>
> = item
