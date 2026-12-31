import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputFileEmits, InputFileSlots } from '@dxtmisha/constructor/InputFile'

import item from './D1InputFile.vue'

import type { InputFileProps } from './props'
export type { InputFileProps } from './props'

export const D1InputFile: DefineSetupFnComponent<
  InputFileProps,
  ShortEmitsToObject<InputFileEmits>,
  SlotsType<InputFileSlots>
> = item
