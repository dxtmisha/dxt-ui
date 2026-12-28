import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'

import item from './CmsThemeSwitch.vue'

import type {
  CmsThemeSwitchEmits,
  CmsThemeSwitchProps,
  CmsThemeSwitchSlots
} from './types'

export type * from './types'

export const CmsThemeSwitch: DefineSetupFnComponent<
  CmsThemeSwitchProps,
  ShortEmitsToObject<CmsThemeSwitchEmits>,
  SlotsType<CmsThemeSwitchSlots>
> = item
