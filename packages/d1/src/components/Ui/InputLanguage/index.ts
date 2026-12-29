import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputLanguageEmits, InputLanguageSlots } from '@dxtmisha/constructor/InputLanguage'

import item from './D1InputLanguage.vue'

import type { InputLanguageProps } from './props'
export type { InputLanguageProps } from './props'

export const D1InputLanguage: DefineSetupFnComponent<
  InputLanguageProps,
  ShortEmitsToObject<InputLanguageEmits>,
  SlotsType<InputLanguageSlots>
> = item
